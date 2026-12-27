export const cards = [
  { id: 'blur', description: 'Paisagem desfocada', direction: -1, ratio: '1.12' },
  { id: 'dog', description: 'Cachorro na praia', direction: 1, ratio: '0.8' },
  { id: 'print', description: 'Comprovante fictício', direction: -1, ratio: '0.706' },
  { id: 'sunset', description: 'Pôr do sol', direction: 1, ratio: '0.8' },
] as const

export type Direction = -1 | 1
export const reviewStart = 0.88

const clamp = (n: number) => Math.min(1, Math.max(0, n))
const smooth = (n: number) => clamp(n) ** 2 * (3 - 2 * clamp(n))

// A pose depends only on the current scroll position, including when scrolling back.
export function readDeck(progress: number) {
  const time = clamp(progress / reviewStart) * cards.length
  const index = Math.floor(time)
  const phase = time - index
  const lift = smooth((phase - 0.1) / 0.37)
  const fly = smooth((phase - 0.54) / 0.4)
  const direction = cards[index]?.direction ?? 1
  return { index, x: direction * (0.18 * lift + 1.12 * fly) }
}

// Distance is relative to the width of the phone. The preview lifts the card
// slightly out of the screen before sending it off to the left or right.
export function cardPose(x: number) {
  const distance = Math.abs(x)
  const sign = Math.sign(x)
  const lift = smooth(distance / 0.18)
  const exit = smooth((distance - 0.18) / 1.12)
  const angle = sign * (lift * 8 + exit * 12)
  const transform = `translate3d(${x * 106.38}%, ${-2 * lift - 8 * exit}%, 0) rotate(${angle}deg) scale(${1 + lift * 0.055})`
  const opacity = 1 - smooth((distance - 0.46) / 0.80)
  return { transform, opacity, lift }
}

export function dragDecision(distance: number): Direction | undefined {
  if (Math.abs(distance) < 0.22) return undefined
  return distance < 0 ? -1 : 1
}
