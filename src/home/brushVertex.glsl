#version 300 es
precision highp float;
precision highp int;
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec4 pigment;
layout(location=3) in float part;

uniform mat3 turn;
uniform vec2 frame;
uniform vec3 placement;
uniform vec2 bend;
uniform bool anchorTips;

out vec3 world;
out vec3 facing;
out vec4 paint;
flat out int piece;

// The same twist and flex as the app's completion brush, in Blender coordinates.
vec3 deform(vec3 c) {
    float tip = 1. - smoothstep(-.72, .12, c.z);
    float grip = smoothstep(.35, 1.1, c.z);
    float a = bend.y * (tip - .35 * grip);
    vec2 xy = mat2(cos(a), sin(a), -sin(a), cos(a)) * c.xy;
    xy.x += bend.x * (.55 * pow(tip, 1.5) - .1 * grip);
    return vec3(xy, c.z + abs(bend.x) * tip * tip * .1);
}

vec3 rotate(vec3 p) {
    return turn * vec3(p.x, p.z, -p.y);
}

vec2 project(vec3 p) {
    return vec2(p.x, -p.y) / (1. - p.z * .09);
}

void main() {
    vec3 p = position / 24000.;
    vec3 n = normalize(normal);
    vec3 t = normalize(cross(n, abs(n.z) < .9 ? vec3(0,0,1) : vec3(1,0,0)));
    vec3 b = cross(n,t);
    vec3 q = deform(p);
    // Recompute the normal after bending so the highlights follow the bristles.
    facing = rotate(normalize(cross(deform(p + t*.002) - q, deform(p + b*.002) - q)));
    paint = pigment;
    piece = int(part + .5);

    vec3 pivot = vec3(0., 0., .19);
    world = rotate(q - pivot);
    vec2 point = project(world);
    if (anchorTips) point -= project(rotate(deform(vec3(-.155, 0., -.72)) - pivot));
    point = placement.xy + point * placement.z;
    float w = 1. - world.z * .09;
    gl_Position = vec4((point / frame * 2. - 1.) * vec2(1., -1.), -world.z * .12, 1.) * w;
}
