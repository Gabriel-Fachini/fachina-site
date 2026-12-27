// MedalInteraction.swift. A flick carries a little momentum, then settles on
// the closest face. Keep the unwrapped angle to allow multiple revolutions.
export function dragPose(yaw: number, dx: number, dy: number) {
  return { yaw: yaw + dx * 1.03, pitch: dy * .62 }
}

export function landing(start: number, distance: number, velocity: number) {
  const residual = Math.max(-265, Math.min(265, velocity * 120))
  const yaw = dragPose(start, distance, 0).yaw
  let stop = Math.round((yaw + residual) / 180)
  if (Math.abs(distance) > 58 && Math.round(start / 180) === stop) stop += Math.sign(distance)
  return stop * 180
}

export function spring(t: number) {
  if (t <= 0) return 0
  if (t >= 1) return 1
  return 1 - Math.exp(-6.36 * t) * (Math.cos(8.6 * t) + .737 * Math.sin(8.6 * t))
}
