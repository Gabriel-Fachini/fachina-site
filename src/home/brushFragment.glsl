#version 300 es
precision highp float;
precision highp int;
in vec3 world;
in vec3 facing;
in vec4 paint;
flat in int piece;
out vec4 color;

struct Lamp { vec3 at, tint; float size, power; };
const Lamp lamps[3] = Lamp[3](
    Lamp(vec3(-2.2, 3.2, 4.), vec3(1., .97, .93), 2.5, 318.),
    Lamp(vec3(3., .5, 3.), vec3(1., .86, .72), 3., 96.),
    Lamp(vec3(0., 3., -3.), vec3(1.), 2., 96.)
);

void main() {
    vec3 n = normalize(facing) * (gl_FrontFacing ? 1. : -1.);
    vec3 v = normalize(vec3(0., 0., 11.) - world);
    vec3 r = reflect(-v, n);
    float ao = paint.a;
    float ndv = clamp(dot(n, v), 0., 1.);
    vec3 albedo = pow(paint.rgb, vec3(2.2));
    bool hair = piece == 0;
    vec3 warm = hair ? pow(vec3(ao), vec3(.45, .95, 1.5)) : vec3(ao);
    float rough = hair ? .45 : .26;
    float coat = hair ? 0. : .6;
    float wrap = hair ? .28 : .06;
    float fresnel = .04 + .96 * pow(1. - ndv, 5.);
    vec3 c = vec3(0.);
    for (int i=0; i<3; i++) {
        Lamp lamp = lamps[i];
        vec3 d = lamp.at - world;
        float dist = length(d);
        d /= dist;
        vec3 axis = normalize(lamp.at);
        float energy = lamp.power / (9.87 * dist * dist) * max(dot(axis, d), 0.);
        float diffuse = max(0., (dot(n, d) + wrap) / (1. + wrap));
        c += albedo * lamp.tint * energy * diffuse * mix(vec3(1.), warm, .75);

        // Rectangular studio lights leave a tight streak in the lacquer.
        float alignment = dot(r, axis);
        if (alignment > .02) {
            vec3 hit = world + r * (dot(lamp.at - world, axis) / alignment) - lamp.at;
            vec3 side = normalize(cross(vec3(0.,1.,0.), axis));
            vec2 q = abs(vec2(dot(hit, side), dot(hit, cross(axis, side)))) / (lamp.size * .5);
            float sharp = 1. - smoothstep(.93, 1.09, max(q.x, q.y));
            float wide = 1. - smoothstep(1. - rough*1.6, 1. + rough*3.4, length(max(q - .35, 0.)) / .65);
            float radiance = lamp.power / (3.1416 * lamp.size * lamp.size);
            c += lamp.tint * radiance * fresnel * (coat * sharp + .55 * wide * (hair ? .35 : .5)) * ao;
        }
    }
    c += albedo * vec3(.9, .93, 1.) * .35 * warm * (.72 + .28*n.y);
    c += coat * fresnel * vec3(.9, .93, 1.) * .35 * ao;
    // Orange backlight and exposure from the app's memory globe.
    vec3 glow = vec3(1., .32, .02) * .55;
    c += glow * (1.25 * pow(1. - ndv, 3.) + .16 * max(-n.y, 0.)) * mix(.4, 1., ao) * (hair ? .75 : 1.);
    color = vec4(pow(max(c * .96, 0.), vec3(1./2.2)), 1.);
}
