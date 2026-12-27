import { ease, mix } from './timeline.ts'

// Positions in radii of the app's globe, measured from its optical centre.
export const room = 1.06
export const pictures = ['dog', 'gallery/5', 'gallery/2', 'gallery/4', 'gallery/1', 'gallery/7', 'gallery/3']
// Angle, radius, width, depth, initial roll. Spacing keeps the main photo clear.
const paths = [
  [-1.99, .486, .176, .2, -.22],
  [.22, .465, .178, -.2, .26],
  [.98, .505, .121, .5, .21],
  [2.00, .71, .219, .8, .27],
  [3.39, .84, .31, 1.1, -.24],
  [-.95, .815, .411, 1.3, -.32],
]

export function orbit(time: number, index: number) {
  const [angle, distance, size, depth, roll] = paths[index - 1]
  const theta = angle + (time - 1.72) * (1.23 + depth * .64)
  const grow = ease(.82 + index * .021, 1.28 + index * .025, time)
  const leave = ease(2.18 + .015 * index, 2.53 + .015 * index, time)
  const z = .16 * Math.sin(theta - angle)
  const radius = distance * (1 + leave * .62)
  return {
    x: radius * Math.cos(theta), y: radius * Math.sin(theta),
    roll: roll + .24 * Math.sin(theta * 1.8 - angle),
    yaw: Math.cos(theta + 1.05) * .44,
    width: size * (1 + z) * grow * (1 - leave),
    blur: depth > 1 ? 3.4 : 0,
  }
}

export function contentsAt(t: number, tilt = 0) {
  const shift = ease(.52, 1.17, t)
  const spin = ease(.04, 1.12, t)
  const sway = Math.sin(Math.PI * spin)
  const move = ease(.36, 1.01, t)
  const brush = {
    frame: 2 * room,
    x: room + mix(.035, 1.24, move),
    y: room + .015 + .38 * move,
    size: 1.36 * (1 - ease(.35, 1.01, t)),
    yaw: -.24 + spin * Math.PI * 2 + tilt * .5,
    pitch: -.12 + .24 * sway,
    roll: -.47 + .29 * sway - .41 * move,
    bend: -.02 - .18 * sway,
    twist: .27 * sway,
  }
  const dog = {
    x: 0, y: 0, blur: 0,
    width: ease(.75, 1.24, t) * (.452 + .31 * ease(2.42, 2.83, t)),
    roll: -.164 * (1 - ease(2.32, 2.77, t)),
    yaw: .3 * (1 - ease(2.32, 2.78, t)) + Math.PI * .5 * ease(2.71, 2.93, t),
  }
  return { brush, dog, shift }
}
