import assert from 'node:assert/strict'
import { test } from 'node:test'
import { beats, storyAt } from '../src/home/timeline.ts'

test('first frame and gallery work before the interactive phone', () => {
  const first = storyAt(0)
  assert.equal(first.title, 1)
  assert.equal(first.bubble, 1)
  assert.equal(first.phone, 0)
  const inside = storyAt(beats.gallery)
  assert.equal(inside.galleryTitle, 1)
  assert.equal(inside.bubble, 1)
  assert.equal(inside.phone, 0)
})

test('every decision reaches review before the brush starts', () => {
  assert.equal(storyAt(beats.deck).progress, 0)
  assert.equal(storyAt(beats.review).progress, .88)
  assert.equal(storyAt(beats.sweep).wipe, 0)
  assert.equal(storyAt(beats.end).wipe, 1)
})

test('all scroll poses are bounded and return unchanged on reverse scroll', () => {
  const times = Array.from({length: 601}, (_, index) => index * beats.end / 600)
  const forward = times.map(storyAt)
  for (const state of forward) {
    assert.equal(state.title * state.galleryTitle + state.galleryTitle * state.reveal, 0)
    for (const n of Object.values(state)) assert.ok(n >= 0 && n <= 1)
    assert.ok(Math.max(state.bubble, Math.min(1, state.phone * 8)) >= .4)
  }
  assert.deepEqual(times.reverse().map(storyAt), forward.reverse())
})
