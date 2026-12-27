#version 300 es
precision highp float;
in vec2 q;
out vec4 color;
uniform sampler2D tunnel;
uniform vec3 lens;

void main() {
    // Project the approved art onto the far wall, behind the individual
    // photographs. The camera rolls more slowly here than on the near planes.
    vec2 p = q * (1.06 / 1.18);
    float c = cos(lens.y), s = sin(lens.y);
    vec2 wall = mat2(c,s,-s,c) * p;
    vec2 uv = (wall - vec2(0., -.058)) * vec2(.625, -.5) / lens.z + .5;
    vec2 edge = smoothstep(vec2(0.), vec2(.11,.08), min(uv,1.-uv));
    float vignette = 1. - smoothstep(.90, 1.056, length(p));
    float amount = lens.x * edge.x * edge.y * vignette;
    color = vec4(texture(tunnel, uv).rgb * amount, amount);
}
