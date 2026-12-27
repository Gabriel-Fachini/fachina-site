export const clamp = (n: number) => Math.max(0, Math.min(1, n))
export const beats = { landing: .82, swipe: 1.03, review: 2.97, end: 3.35 }

export function ease(a: number, b: number, at: number) {
  const x = clamp((at - a) / (b - a))
  return x * x * (3 - 2 * x)
}

// Positions are in stable viewport heights. The title leaves before the phone
// crosses the page, and the instructions appear only after the fan has closed.
export function storyAt(t: number) {
  return {
    hero: 1 - ease(.045, .41, t),
    fan: 1 - ease(.04, .55, t),
    dock: ease(.16, beats.landing, t),
    guide: ease(.57, beats.landing, t),
    progress: clamp((t - beats.swipe) / (beats.review - beats.swipe) * .88),
  }
}

export function demoHeight(w: number, h: number, header: number, stacked: boolean) {
  const space = h - header
  return stacked ? Math.min(.68 * space, 1.45 * w) : Math.min(.80 * space, .63 * w)
}
