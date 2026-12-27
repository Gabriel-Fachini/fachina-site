#version 300 es
precision highp float;
in vec2 fragmentLocal;
flat in float strength;
flat in float radius;
out vec4 outputColor;
void main(){
    vec2 uv=abs(fragmentLocal);
    float d=length(uv);
    float a=min(uv.x,uv.y);
    float b=max(uv.x,uv.y);
    float width=.012+.108*exp(-7.*b);
    float crossLight=(1.-smoothstep(width*.3,width*1.34,a))*(1.-smoothstep(.18,1.,b));
    float halo=.52*exp(-d*d*5.3)+.68*exp(-d*d*28.);
    float core=1.-smoothstep(.056,.138,d);
    float alpha=clamp(max(halo,1.31*crossLight+core)*strength,0.,1.);
    vec3 light=mix(vec3(.69,.922,1.),vec3(1.),min(1.,crossLight+core+.18));
    outputColor=vec4(light*alpha,alpha);
}
