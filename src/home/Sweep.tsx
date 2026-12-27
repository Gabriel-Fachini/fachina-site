import { useEffect, useRef, useState } from 'react'
import { href } from '../config'
import { ease } from './timeline'

export function Sweep({ progress }: { progress: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [failed, setFailed] = useState(false)
  const [paint, setPaint] = useState<((p: number) => void) | null>(null)
  useEffect(() => {
    const node = canvas.current!
    const abort = new AbortController()
    const fallback = () => {
      setFailed(true)
      setPaint(null)
      abort.abort()
    }
    node.addEventListener('webglcontextlost', fallback)
    import('./brush').then(({ makeBrush }) => makeBrush(node, abort.signal))
      .then(draw => {
        if (abort.signal.aborted) return
        if (draw) setPaint(() => draw)
        else fallback()
      })
      .catch(fallback)
    return () => {
      node.removeEventListener('webglcontextlost', fallback)
      abort.abort()
    }
  }, [])
  useEffect(() => {
    if (!paint || progress <= 0 || progress >= 1) return
    const node = canvas.current!
    const draw = () => {
      const w = node.clientWidth, h = node.clientHeight
      const scale = Math.min(devicePixelRatio, 2, 1220 / Math.max(w, h))
      const width = Math.round(w * scale), height = Math.round(h * scale)
      if (node.width !== width || node.height !== height) {
        node.width = width
        node.height = height
      }
      paint(progress)
    }
    draw()
    window.addEventListener('resize', draw)
    return () => window.removeEventListener('resize', draw)
  }, [paint, progress])

  const opacity = ease(0, .34, progress) * (1 - ease(.68, 1, progress))
  const edge = 150 - 200 * progress
  return (
    <div aria-hidden="true" className="sweep" style={{ visibility: progress ? 'visible' : 'hidden' }}>
      <div className="line" style={{ left: edge + '%', opacity }} />
      <canvas ref={canvas} style={{ visibility: progress > 0 && progress < 1 ? 'visible' : 'hidden' }} />
      {failed && <img src={href('/story/sweep.webp')} alt="" style={{ opacity }} />}
    </div>
  )
}
