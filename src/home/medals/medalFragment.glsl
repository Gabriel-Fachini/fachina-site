#version 300 es
precision highp float;
uniform mat3 rotation;
uniform sampler2D seam;
uniform sampler2D brush;
uniform int tier;
uniform int family;
in vec3 P, N, W;
flat in vec4 M;
out vec4 finalColor;

float noise(vec2 p) {
    vec3 v = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973));
    v += dot(v,v.yzx+33.33);
    return fract((v.x+v.y)*v.z);
}
float stripe(float a,float b,float w) {
    float d=(a-b)/w;
    return exp(-d*d);
}
// Folha difrativa. A fase depende do olhar em coordenadas locais da peça.
vec3 rainbow(float phase) {
    // Reflexos largos, perolados e sem uma faixa verde saturada.
    const vec3 colors[8]=vec3[](
        vec3(.831,.735,1.),vec3(1.,.65,.898),vec3(1.,.914,.955),vec3(1.,.966,.717),
        vec3(.788,1.,.925),vec3(.531,.945,1.),vec3(.893,.974,1.),vec3(.49,.688,1.));
    float t=fract(phase)*8.;
    int k=min(7,int(floor(t)));
    return mix(colors[k],colors[(k+1)%8],smoothstep(0.,1.,fract(t)));
}
float glints(vec2 point,float phase) {
    vec2 cell=floor(point);
    float q=noise(cell+vec2(17.,-9.));
    vec2 center=fract(point)-(.23+.54*vec2(noise(cell),q));
    float d=length(center);
    float flash=pow(max(0.,cos(22.*phase+48.*q)),16.);
    float rays=exp(-d*10.)*exp(-41.*min(abs(center.x),abs(center.y)));
    return flash*(.86*stripe(d,0.,.029)+1.3*rays);
}
void main() {
    vec3 V = normalize(vec3(0.,0.,13.)-W);
    vec3 n = normalize(N);
    bool metal = M.a < .5;
    bool back = n.z < -.90 && P.z < -.060;
    if(back) n=normalize(n+vec3(.055*P.xy,0.));
    // Restaura a variação contínua das normais depois da quantização da malha.
    if(n.z>.94 && M.a<1.5){
        vec2 gradient=P.xy;
        if(family==0){
            vec2 p=pow(abs(P.xy),vec2(2.0625));
            gradient=sign(P.xy)*pow(abs(P.xy),vec2(3.125))/pow(max(dot(p,p),.0001),.51515);
        } else if(family==2)gradient.x/=.955;
        n=normalize(mix(n,vec3(.214*gradient,1.),.83));
    }
    vec3 normal = normalize(rotation * n);
    vec3 r = reflect(-V,normal);
    float ndv = clamp(dot(V,normal),0.,1.);
    float fresnel = pow(1.-ndv,4.);
    float grain = noise(floor(P.xy*1100.))-.5;
    vec3 c;
    vec3 look = V*rotation;
    float phase = .494*P.x+.297*P.y+.175 + .741*look.x + .502*look.y +
                  .047*sin(4.47*P.y+2.2*P.x+3.1*look.x) + .134*(1.-look.z);
    if(family==0)phase+=.235-.572*P.y;
    if(family==2)phase+=.835+.110*P.x-.148*P.y;
    vec3 foil = (tier==4) ? rainbow(phase) : vec3(1.);
    if (metal) {
        // Refletores de larguras diferentes se deslocam pelo chanfro ao girar a peça.
        float d = r.x*.67 + r.y*.66 + .38*r.z;
        float a = atan(r.x,r.z);
        float t = .287 + .15*r.y + .086*r.x;
        t += .549 * smoothstep(-.15,.51,d);
        t += .223*stripe(d,.642,.148);
        t -= .166*stripe(a+.20*r.y,-.395,.198);
        t += .42*stripe(a+.21*r.y,-.79,.182);
        t += .54*stripe(a-.05*r.y,1.26,.145);
        t += .62*stripe(r.y,-.79,.084);
        t += .72*stripe(a+.4*r.y,-2.37,.195);
        t += .36*stripe(a-.13*r.y,2.76,.30);
        t += .41*stripe(r.y,.935,.073);
        t = clamp(t + fresnel*.20,.13,1.115);
        t = mix(t, .117+t*.793, smoothstep(.78,.992,abs(n.z)));
        if(!back){
            t+=.093*stripe(P.x*.74-P.y*.37+look.x*2.5,.32,.328);
            t+=.037*stripe(P.x*.64-P.y*.49+look.x*2.5,.07,.043);
            t+=.068*r.z*stripe(length(P.xy),.942,.039);
        }
        if (back) {
            float b = dot(r,vec3(.994,-.098,0.));
            float slope = W.y*.085 + W.x*.018;
            t = .417 + slope + .047*r.z + .039*r.y;
            t += .119*stripe(b,.146,.157) - .242*stripe(b,-.244,.117);
            t += .135*stripe(b,-.61,.154) - .12*stripe(b,.44,.147);
            t += .14*stripe(b,.86,.16);
            t -= .052*(1.-ndv);
            t += .08 * smoothstep(.63,.99,length(P.xy));
            t += (noise(floor(P.xy*vec2(23.,2050.)))-.5)*.013;
        }
        vec3 alloy = vec3(.969,.983,1.);
        if(tier==0)alloy=vec3(1.08,.695,.414);
        if(tier==2)alloy=vec3(1.104,.918,.433);
        if(tier==3)alloy=vec3(.717,.916,1.091);
        if(tier==4)alloy=foil*1.097;
        c = t*alloy + max(0.,t-.828)*vec3(.19,.27,.58);
        if(tier==4) {
            if(back) {
                float margin=smoothstep(.28,1.,length(P.xy*vec2(.83,1.26)));
                c = rainbow(phase*.94)*(.178+.542*t+margin*.255);
            } else {
                vec3 pearl=foil*(.615+.442*t);
                c=mix(c,pearl,smoothstep(.27,.8,n.z));
                c+=.045*stripe(fract(phase+.12),.5,.076);
            }
        }
        c += grain*(back?.018:.032);
        if (back) {
            float ink=texture(brush,.5-P.xy*1.75).a;
            vec3 stamp=tier==2?vec3(1.,.934,.522):(tier==0?vec3(1.,.901,.742):vec3(.986,.997,1.));
            c=mix(c,stamp*(.924+.095*ndv),ink);
        }
        if(abs(n.z)<.15 && P.z<-.009 && P.z>-.014)c*=.42;
    } else if(M.a < 1.5) {
        float shadow = texture(seam,(P.xy*vec2(.5,-.5)+.5)).r;
        float front = max(0.,dot(normal,vec3(.382,.41,.824)));
        float uv = clamp(.519 + .35*W.x + .43*W.y + .055*normal.x,0.,1.);
        float light = .663 + .331*pow(uv,.82);
        light *= .571 + .502*front;
        float white = smoothstep(.22,1.,uv)*(.03 + .034*front);
        float glare = stripe(r.x-.224*r.y,.425,.496)*smoothstep(-.61,.22,r.y)*.044;
        c = M.rgb*light + vec3(white+glare+fresnel*.08);
        if(tier==4){
            float lum=dot(M.rgb,vec3(.239,.589,.172));
            vec3 base=rainbow(phase+.019*cos(length(P.xy)*4.-look.y*3.5));
            float band=stripe(fract(phase*2.+.2),.5,.169);
            float depth=mix(.22,.59,smoothstep(.15,.966,lum));
            // O esmalte fornece a cor de fundo. Só o reflexo se desloca.
            vec3 pastel=base*(.95+.055*front);
            c=mix(c,pastel,depth+.184*band);
            c+=.053*base+.022*band;
            if(family==2&&lum>.95)c=mix(c,vec3(1.,.998,.959),.53);
            c+=glints(P.xy*14.6,phase)*.246+glints(P.xy*26.23,phase)*.128;
        }
        c *= (1.-(tier==4?.493:.548)*shadow);
        c += grain*.020;
    } else {
        // O aro de diamante contém 192 facetas reais. Cada normal recebe luz diferente.
        float cut=sin(13.*r.x+7.5*r.y+3.8*r.z);
        vec3 prism=mix(vec3(.42,.60,.98),vec3(.55,.98,1.),.5+.5*cos(16.*r.y+6.*r.x));
        c=mix(prism,vec3(1.),.22+.66*smoothstep(-.5,.71,cut));
        c*=.78+.226*cut+.124*r.z;
        c+=.26*pow(max(0.,dot(r,normalize(vec3(-.35,.51,.65)))),19.);
        c+=.15*fresnel;
    }
    finalColor = vec4(c,1.);
}
