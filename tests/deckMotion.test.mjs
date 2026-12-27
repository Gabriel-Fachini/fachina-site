import assert from 'node:assert/strict'
import { test } from 'node:test'
import { cardPose, cards, dragDecision, readDeck, reviewStart } from '../src/home/deckMotion.ts'

test('the four scroll swipes match the example, including on the way back', () => {
  const poses = [0, 1, 2, 3, 2, 1, 0].map(i => {
    const { index, x } = readDeck(reviewStart * (i + .5) / cards.length)
    assert.equal(index, i)
    assert.equal(cardPose(x).lift, 1)
    return [cards[index].id, Math.sign(x)]
  })
  assert.deepEqual(poses, [
    ['dog', 1], ['blur', -1], ['sunset', 1], ['print', -1],
    ['sunset', 1], ['blur', -1], ['dog', 1],
  ])
})

test('the opening pose is centered and review persists to the end', () => {
  for (const t of [-1, 0]) {
    const { index, x } = readDeck(t)
    assert.equal(index, 0)
    assert.equal(Math.abs(x), 0)
  }
  for (const t of [reviewStart, 1, 1.4]) {
    assert.equal(readDeck(t).index, cards.length)
  }
  for (const sign of [-1, 1]) {
    assert.equal(cardPose(sign * .18).opacity, 1)
    assert.equal(cardPose(sign * 1.3).opacity, 0)
  }
})

test('a short drag cancels and a decisive drag works in either direction', () => {
  for (const amount of [-.21, 0, .21]) assert.equal(dragDecision(amount), undefined)
  for (const sign of [-1, 1]) {
    assert.equal(dragDecision(sign * .22), sign)
    assert.equal(dragDecision(sign), sign)
  }
})
