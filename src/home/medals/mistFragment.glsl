#version 300 es
precision highp float;
precision highp sampler3D;
uniform sampler3D density;
uniform vec3 state;
uniform int family;
in vec2 plane;
out vec4 fog;
float sampleN(vec3 p){return texture(density,(p+.5)/48.).r;}
float fbm(vec3 p){
    float a=.64;
    float d=0.;
    const mat3 r=mat3(.00,.80,.60,-.8,.36,-.48,-.60,-.48,.64);
    for(int j=0;j<3;j++){
        d+=a*sampleN(p);
        p=2.13*(r*p)+vec3(9.63,4.42,2.16);
        a*=.365;
    }
    return d;
}
vec3 pastel(float f) {
    vec3 a=vec3(.48,.87,1.);
    vec3 b=vec3(.53,.41,1.);
    vec3 c=vec3(1.,.48,.857);
    vec3 d=vec3(1.,.861,.646);
    vec3 h=mix(a,b,smoothstep(.1,.45,f));
    h=mix(h,c,smoothstep(.43,.68,f));
    return mix(h,d,smoothstep(.72,.96,f));
}
void main(){
    float age=state.x;
    // Fit the volume around a full-size medal, keeping soft canvas edges.
    vec2 p=plane*.686;
    vec2 uv=abs(plane/1.674);
    float fade=1.-smoothstep(.86,1.,max(uv.x,uv.y));
    float r=length(p);
    if(r>1.632 || r<.28){fog=vec4(0.);return;}
    float radius=family==0?pow(dot(p*p,p*p),.25):r;
    if(family==2)radius=.975*max(abs(p.x)*1.109,abs(p.y)*.963+abs(p.x)*.556);
    float h=atan(p.y,p.x)+float(family)*3.2;
    float t=age*.156;
    vec3 seed=vec3(p*1.985+vec2(3.1,-t*.94),t*.79+float(family)*5.74);
    vec2 swirl=vec2(fbm(seed),fbm(seed+vec3(16.3,5.1,6.2)))-.5;
    float waver=.055*sin(5.*h+.7*age+3.*swirl.y)+.056*cos(6.*h+swirl.x*4.-.41*age);
    float ring=radius-.96+waver+.49*swirl.x;
    float envelope=exp(-5.52*ring*ring);
    float edge=(1.-smoothstep(.996,1.624,r))*smoothstep(.15,.858,r);
    float alpha=0.;
    vec3 glow=vec3(0.);
    vec3 s=vec3(p*3.01+1.58*swirl+vec2(8.54,-1.46*t),t*.63);
    for(int i=0;i<3;i++){
        float z=(float(i)-1.)*.39;
        vec3 q=s+vec3(.61*swirl*z,z+.19*sin(h-t));
        float n=fbm(q+vec3(.75*swirl,t*.35));
        float folds=fbm(q*1.41+vec3(1.62*n-1.,-.75*swirl.y,z));
        float plume=.149+.128*swirl.y;
        float ribbon=ring+(n-.5)*.685+z*.139;
        float fine=exp(-abs(folds+.291*ribbon-.512)*16.);
        float wisps=.022+.275*smoothstep(.32,.69,folds)+fine*.46;
        float puff=exp(-ribbon*ribbon/(plume+plume*z*.2)-z*z*2.1);
        float a=clamp(.58*wisps*puff,0.,.66);
        float hue=.47+.29*sin(h*2.+t+state.y*.721+2.15*n)+.35*swirl.x+.23*state.z+z*.13;
        vec3 tint=pastel(hue)+fine*.096;
        glow+=(1.-alpha)*tint*a;
        alpha+=(1.-alpha)*a;
    }
    // Intervalos mais transparentes entre as plumas evitam um anel fechado.
    float gap=smoothstep(-.77,.83,cos(h*3.+.62*t+swirl.x*2.46));
    float intensity=(.237+.294*gap)*(.54+.546*smoothstep(.21,.72,swirl.y+.5))*edge;
    vec3 haze=glow*intensity+.019*pastel(.5+.38*cos(h*2.-t))*envelope*edge;
    fog=fade*vec4(haze,clamp(alpha*intensity+.019*edge*envelope,0.,1.));
}
