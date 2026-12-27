import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { test } from 'node:test'
import { inflateRawSync } from 'node:zlib'
import { medals } from '../src/home/medals/catalog.ts'
import { dragPose, landing, spring } from '../src/home/medals/motion.ts'

test('the public collection contains only one row of five streak medals', () => {
  assert.deepEqual(medals.map(m => m.days), [3, 7, 14, 30, 100])
  assert.deepEqual(medals.map(m => m.tier), [0, 1, 2, 3, 4])
  assert.ok(medals.every(m => m.finish.length === 2 && m.family === 2))
  const files = readdirSync('public/story/medals/').filter(f => f.endsWith('.fmedal'))
  assert.deepEqual(files.sort(), medals.map(m => m.id + '.fmedal').sort())
})

test('each poster, thumbnail and matching packed 3D model is present and valid', () => {
  for (const { id } of medals) {
    const dir = 'public/story/medals/'
    for (const path of [id, 'thumb/' + id]) assert.ok(statSync(dir + path + '.webp').size > 0)
    const mesh = readFileSync(dir + id + '.fmedal')
    const vertices = mesh.readUInt32LE(4), indices = mesh.readUInt32LE(8)
    assert.equal(mesh.toString('ascii', 0, 4), 'FAM1')
    assert.ok(vertices > 0 && vertices <= 65535 && indices > 0 && indices % 3 === 0)
    assert.equal(inflateRawSync(mesh.subarray(12)).length, 384 + vertices * 10 + indices * 2 + 512 * 512, id)
  }
})

test('a drag rotates on both axes and the release settles on either face', () => {
  assert.deepEqual(dragPose(0, 100, 100), { yaw: 103, pitch: 62 })
  assert.deepEqual(dragPose(180, -100, -100), { yaw: 77, pitch: -62 })
  for (const side of [-1, 1]) {
    assert.equal(Math.abs(landing(0, side * 58, 0)), 0)
    assert.equal(landing(0, side * 59, 0), side * 180)
    assert.equal(landing(0, side * 20, side * .7), side * 180)
    assert.equal(landing(180, side * 330, 0), 180 + side * 360)
  }
  assert.equal(spring(-1), 0)
  assert.equal(spring(0), 0)
  assert.ok(spring(.4) > 1)
  assert.equal(spring(1.2), 1)
})
