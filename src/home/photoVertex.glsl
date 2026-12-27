#version 300 es
precision highp float;
uniform vec3 pose;
uniform vec2 rotation;
out vec2 uv;
void main() {
    vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.;
    uv = p * .5 + .5;
    float c = cos(rotation.x), s = sin(rotation.x);
    vec2 pos = p * pose.z * vec2(.5, .59);
    float w = 1. + sin(rotation.y) * pos.x * .42;
    pos.x *= cos(rotation.y);
    pos = mat2(c,s,-s,c) * pos + pose.xy * w;
    gl_Position = vec4(pos / vec2(1.06, -1.06), 0., w);
}
