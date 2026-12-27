#version 300 es
precision highp float;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in float material;
uniform mat3 rotation;
uniform vec4 paint[16];
out vec3 P, N, W;
flat out vec4 M;
void main() {
    P = pos / 24000.;
    W = rotation * P;
    N = normal / 127.;
    M = paint[int(material)];
    gl_Position = vec4(W.xy / 1.148, -W.z * .52, 1. - W.z * .077);
}
