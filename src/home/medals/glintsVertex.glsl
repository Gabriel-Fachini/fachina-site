#version 300 es
precision highp float;
uniform mat3 pose;
uniform vec4 marks[8];
out vec2 fragmentLocal;
flat out float strength;
flat out float radius;
void main(){
    const vec2 corners[6]=vec2[](vec2(-1.,-1.),vec2(1.,-1.),vec2(-1.,1.),
                                   vec2(-1.,1.),vec2(1.,-1.),vec2(1.,1.));
    int i=gl_VertexID/6;
    vec4 mark=marks[i];
    vec3 p=pose*vec3(mark.xy,i<5?.053:.102);
    vec3 v=vec3(0.,0.,1.)*pose;
    float angle=(v.x*6.3+v.y*5.8)*(i%2==0?1.:-.85);
    float pulse=pow(max(0.,cos(mark.w+angle)),8.);
    strength=smoothstep(.19,.63,v.z)*(.17+.83*pulse);
    radius=mark.z*(.58+.42*pulse);
    fragmentLocal=corners[gl_VertexID%6];
    float turn=sin(float(i)*1.63)*.29;
    vec2 d=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*fragmentLocal;
    gl_Position=vec4((p.xy+radius*d)/1.148,0.,1.-p.z*.077);
}
