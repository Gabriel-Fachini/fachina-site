import assert from 'node:assert/strict'
import { test } from 'node:test'
import { beats, demoHeight, storyAt } from '../src/home/timeline.ts'
import { cards, readDeck } from '../src/home/deckMotion.ts'

test('the same phone starts in the hero and parks before the first swipe', () => {
  assert.deepEqual(storyAt(0), {hero: 1, fan: 1, dock: 0, guide: 0, progress: 0})
  assert.deepEqual(storyAt(beats.landing), {hero: 0, fan: 0, dock: 1, guide: 1, progress: 0})
  assert.equal(storyAt(beats.swipe).progress, 0)
  for (const t of [beats.review, beats.end, beats.end + 1]) {
    assert.equal(readDeck(storyAt(t).progress).index, cards.length)
  }
})

test('the prints always clear before instructions and scroll is reversible', () => {
  const times = Array.from({ length: 601 }, (_, index) => index * beats.end / 600)
  const forward = times.map(storyAt)
  for (const state of forward) {
    assert.equal(state.hero * state.guide, 0)
    assert.equal(state.fan * state.guide, 0)
    if (state.progress) assert.equal(state.dock, 1)
    for (const n of Object.values(state)) assert.ok(n >= 0 && n <= 1)
  }
  assert.deepEqual(times.reverse().map(storyAt), forward.reverse())
})

test('the centered demo leaves room for its instructions', () => {
  for (const [w, h, header, stacked] of [
    [390, 844, 68, true], [320, 568, 58, true], [768, 1024, 68, true],
    [1440, 900, 90, false], [844, 390, 54, false], [1024, 980, 98, false],
  ]) {
    const size = demoHeight(w, h, header, stacked)
    assert.ok(size > 0)
    assert.ok(size / 2.09 < w * (stacked ? .7 : .31))
    const center = header + (h - header) * (stacked ? .47 : .456)
    assert.ok(center - size / 2 > header + (stacked ? 48 : 8))
    assert.ok(center + size / 2 < h - (stacked ? 65 : 32))
  }
})
