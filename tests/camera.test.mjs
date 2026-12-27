import assert from 'node:assert/strict'
import { test } from 'node:test'
import { cameraAt } from '../src/home/camera.ts'
import { contentsAt, orbit, pictures } from '../src/home/orbit.ts'
import { beats, storyAt } from '../src/home/timeline.ts'

const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, a + ' != ' + b)
const times = Array.from({length: 294}, (_, i) => i / 100)

test('the zoom waits for the heading to clear and leaves space above the main photo', () => {
  for (const [width, height, side, x, y, headingBottom] of [
    [390,844,420,195,568,192], [1440,900,746,1020,464,243],
    [320,568,288,160,398,140], [844,390,310,605,210,118],
  ]) {
    const camera = t => cameraAt(t, { width, height, side, x, y, headingBottom })
    const start = camera(0)
    close(start.size, side)
    for (const t of times) {
      const scene = camera(t)
      if (storyAt(t).title) assert.deepEqual(scene, start)
      if (storyAt(t).galleryTitle) {
        const halfDiagonal = contentsAt(t).dog.width * .775 * scene.size / 2.36
        assert.ok(scene.y - halfDiagonal > headingBottom)
        assert.ok(scene.y + halfDiagonal < height)
      }
    }
    assert.deepEqual([...times].reverse().map(camera), times.map(camera).reverse())
  }
})

test('the camera enters the globe and the pictures orbit clockwise at different depths', () => {
  const centre = contentsAt(beats.gallery)
  assert.equal(centre.shift, 1)
  assert.equal(centre.brush.size, 0)
  assert.equal(centre.dog.x, 0)
  assert.equal(centre.dog.y, 0)
  const speeds = new Set()
  for (let i = 1; i < pictures.length; i++) {
    const start = orbit(beats.gallery, i)
    const next = orbit(beats.gallery + .4, i)
    close(Math.hypot(start.x, start.y), Math.hypot(next.x, next.y))
    const cross = start.x * next.y - start.y * next.x
    assert.ok(cross > 0)
    speeds.add(Math.atan2(cross, start.x * next.x + start.y * next.y).toFixed(2))
    assert.equal(orbit(beats.deck, i).width, 0)
  }
  assert.ok(speeds.size > 2)
})

// Project all four corners as in photoVertex.glsl. A separating axis between
// the two tilted rectangles means that no foreground print covers the dog.
function corners({ width, x, y, yaw, roll }) {
  const c = Math.cos(roll), s = Math.sin(roll)
  return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v]) => {
    const w = 1 + Math.sin(yaw) * u * width * .21
    const a = u * width * .5 * Math.cos(yaw) / w, b = v * width * .59 / w
    return [x + a*c - b*s, y + a*s + b*c]
  })
}

function separated(a, b) {
  return [a,b].some(rect => rect.some(([x,y], i) => {
    const [X,Y] = rect[(i + 1) % 4]
    const project = ([px,py]) => px * (Y-y) - py * (X-x)
    const one = a.map(project), two = b.map(project)
    return Math.max(...one) < Math.min(...two) || Math.max(...two) < Math.min(...one)
  }))
}

test('the central picture stays unobstructed before turning into the swipe demo', () => {
  for (const time of times) {
    const { dog } = contentsAt(time)
    for (let i = 1; i < pictures.length; i++) {
      const photo = orbit(time, i)
      if (photo.width < .014 || dog.width < .014) continue
      assert.ok(separated(corners(dog), corners(photo)), 'photo ' + i + ' at ' + time)
    }
  }
  close(contentsAt(2.93).dog.yaw, Math.PI / 2)
})
