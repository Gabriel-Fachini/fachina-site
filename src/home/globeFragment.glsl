#version 300 es
precision highp float;

// Fachina's MemoryGlobe.metal and design/revisao-conclusao/src/globo.js.
// The inner render target covers 1.06 radii on either side of the origin.
in vec2 q;
uniform highp sampler2D inside;
uniform vec2 tilt;
uniform float progress;
out vec4 color;

const vec3 amber = vec3(1., .36, .08);

float stripe(float x, float center, float width) {
    float d = (x - center) / width;
    return exp(-d * d);
}

float glow(vec2 delta, vec2 spread) {
    vec2 d = delta / spread;
    return exp(-dot(d, d));
}

// The light passing through the glass gathers just below the globe.
vec3 stage(vec2 p, float r) {
    vec2 foot = p - vec2(.035 + .07 * tilt.x, -1.052);
    float pool = glow(foot, vec2(.51, .055));
    float line = glow(foot, vec2(.22, .012));
    float halo = stripe(r, 1., .084) * smoothstep(-.4, .86, -p.y);
    return (amber * (.28 * pool + .095 * halo) + vec3(1., .75, .46) * .54 * line)
        * (1. - smoothstep(1.10, 1.175, r));
}

void main() {
    float radius = length(q);
    float aa = max(fwidth(radius) * .75, .0001);
    float mask = 1. - smoothstep(1. - aa, 1. + aa, radius);
    vec3 floorLight = stage(q, radius);
    float fade = 1. - smoothstep(.99, 1.058, max(abs(q.x), abs(q.y)));
    float openLens = smoothstep(.08, 1., progress);
    if (mask == 0.) {
        vec3 field = texture(inside, q * (.5 / 1.06) + .5).rgb * fade;
        color = vec4(mix(floorLight, field, openLens), 1.);
        return;
    }

    float r = min(radius, .9995);
    float z = sqrt(1. - r * r);
    vec2 dir = q / max(radius, .0001);
    float gallery = smoothstep(0., 1., progress);
    float reflection = 1. - .72 * gallery;

    // Water magnification and restrained dispersion at the wall. The inner
    // framebuffer already contains premultiplied photos and the brush mesh.
    // Unbend the sampling coordinates as the camera crosses the wall.
    // Each photograph has only one projected position throughout the move.
    vec2 core = q * mix(mix(.83, 1.02, r * r * r), 1., openLens) * (.5 / 1.06);
    float split = mix(.012, .004, gallery) * smoothstep(.53, .96, r);
    vec4 mid = texture(inside, core + .5);
    vec4 red = texture(inside, core * (1. + split) + .5);
    vec4 blue = texture(inside, core * (1. - split) + .5);
    vec3 cover = vec3(red.a, mid.a, blue.a);
    float haze = glow(q + vec2(0., .58), vec2(.70));
    float pool = glow(q - vec2(.05, -.84), vec2(.45, .36));
    vec3 c = amber * (.044 + .21 * haze) + vec3(1., .70, .38) * .13 * pool;
    c = c * (1. - .32 * gallery) * (1. - cover) + vec3(red.r, mid.g, blue.b);
    float wall = smoothstep(.70, .955, r) * (1. - smoothstep(.955, 1., r) * .7);
    c *= 1. - mix(.56, .30, gallery) * wall;

    // Studio window, small companion light and the vertical softbox.
    vec2 lamp = normalize(vec2(-.66, .75) + vec2(.5, -.5) * tilt);
    float along = dot(dir, lamp);
    float beam = stripe(r, .785, mix(.035, .072, smoothstep(.80, 1., along)));
    vec2 dotLight = mat2(.86, .51, -.51, .86) * lamp * .80;
    float spot = glow(q - dotLight, vec2(.040));
    c += vec3(1., .985, .96) * (.56 * beam * smoothstep(.74, .985, along) + .55 * spot) * reflection;
    vec2 rightLamp = normalize(vec2(.99, .10 + tilt.y * .30));
    c += vec3(1., .88, .74) * stripe(r, .86, .020) * smoothstep(.86, .995, dot(dir, rightLamp)) * .30 * reflection;

    // Caustic in the lower curve and a narrow curved bounce in the glass.
    float low = max(dot(dir, normalize(vec2(.22 - tilt.x * .40, -1.))), 0.);
    float caustic = smoothstep(.70, .93, r) * (1. - smoothstep(.945, .992, r));
    c += vec3(1., .64, .36) * caustic * pow(low, 3.2) * (1. - .60 * gallery);
    c += vec3(1., .93, .80) * stripe(r, .945, .016) * pow(low, 9.) * .82;
    vec2 mirror = 2. * z * q + vec2(tilt.x, -tilt.y) * .30;
    vec2 box = abs(mirror + vec2(.45, .86)) - vec2(.28, .008);
    float distanceToStrip = length(max(box, 0.)) + min(max(box.x, box.y), 0.) - .02;
    c += vec3(1., .65, .39) * (1. - smoothstep(-.030, .030, distanceToStrip)) * .34 * reflection;

    // The two hot arcs follow the studio key. Keep thin-film colour at the rim.
    vec2 key = normalize(vec2(-.72, .70) + vec2(.7, -.7) * tilt);
    float side = dot(dir, key);
    float fire = pow(max(side, 0.), 2.5) + .62 * pow(max(-side, 0.), 3.2);
    vec3 film = .5 + .5 * cos(vec3(0., 2.09, 4.19) + 23. * z + 4. * side);
    c += (.055 + .17 * film) * stripe(r, .962, .031) * (.54 + .50 * fire);
    c += vec3(1., .97, .93) * stripe(r, .984, .0085) * (.16 + 1.05 * fire);
    c += pow(1. - z, 5.) * mix(amber, vec3(1.), .45) * .23;

    color = vec4(mix(mix(floorLight, c, mask), mid.rgb * fade, openLens), 1.);
}
