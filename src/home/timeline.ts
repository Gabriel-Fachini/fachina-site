// Time is measured in screen lengths. All poses are absolute, including on a
// reverse scroll, on a fast jump past a scene, and after restoring a tab.
export const beats = { gallery: 1.72, deck: 3.42, review: 6.5, sweep: 7.25, end: 8.38 }
export const clamp = (n: number) => Math.max(0, Math.min(1, n))
export const mix = (a: number, b: number, t: number) => a + t * (b - a)
export function ease(a: number, b: number, at: number) {
  const x = clamp((at - a) / (b - a))
  return x * x * (3 - 2 * x)
}

export function storyAt(time: number) {
  const galleryTitle = ease(1.07, 1.37, time) * (1 - ease(2.21, 2.54, time))
  return {
    title: 1 - ease(.04, .37, time),
    bubble: 1 - ease(2.84, 3.07, time),
    galleryTitle,
    phone: 1 - (1 - clamp((time - 2.93) / (beats.deck - 2.93))) ** 2,
    reveal: ease(2.57, 2.91, time),
    progress: clamp((time - beats.deck) / (beats.review - beats.deck) * .88),
    wipe: ease(beats.sweep, beats.end, time),
  }
}
