#version 300 es
out vec2 plane;
void main(){
    const vec2 vertices[3]=vec2[](vec2(-1.,-1.),vec2(3.,-1.),vec2(-1.,3.));
    vec2 p=vertices[gl_VertexID];
    plane=p*1.674;
    gl_Position=vec4(p,0.,1.);
}
