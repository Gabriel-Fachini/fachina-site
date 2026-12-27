import { ease, mix } from './timeline.ts'

export type View = { width: number; height: number; side: number; x: number; y: number; headingBottom: number }

export function cameraAt(time: number, view: View) {
  const { width, height, x, y, side, headingBottom } = view
  const follow = ease(.37, 1.32, time)
  const land = ease(2.37, 2.93, time)
  const top = Math.max(.22 * height, headingBottom + 8)
  const endY = Math.max(height * .579, top + .32 * height)
  const tunnel = Math.min(width * 2.13, height * (width > height ? 1.17 : 1.015))
  const size = mix(side, tunnel, follow)
  return {
    x: mix(x, width / 2, follow),
    y: mix(y, endY, follow),
    size: mix(size, Math.min(.74 * height, width), land),
    land,
  }
}
