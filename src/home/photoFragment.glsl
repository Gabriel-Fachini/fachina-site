#version 300 es
precision highp float;
uniform sampler2D photo;
uniform vec2 crop;
uniform float blur;
in vec2 uv;
out vec4 color;
void main() {
    vec2 d = abs((uv - .5) * vec2(1., 1.18)) - vec2(.412, .502);
    float edge = length(max(d, 0.)) + min(max(d.x,d.y),0.) - .088;
    float aa = max(fwidth(edge), .0001) + .028 * blur;
    float cover = 1. - smoothstep(-aa, 0., edge);
    vec3 c = texture(photo, (uv - .5) * crop + .5, blur).rgb;
    c = mix(c, vec3(1., .95, .88), smoothstep(-.015-aa, -.015, edge));
    color = vec4(c, 1.) * cover;
}
