import { useEffect, useRef, useState } from 'react'
import { clamp } from './timeline'

const films = import.meta.glob<string>('./media/*.mp4', { import: 'default', query: '?url', eager: true })

// Seek only when the decoder is ready. While a request is pending, discard
// intermediate positions instead of building a queue during a fast flick.
export function Film({ name, progress }: { name: string; progress: number }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [painted, setPainted] = useState(false)
  const src = films['./media/' + name + '.mp4']
  const wanted = useRef(0)
  const sync = useRef<() => void>(() => {})
  useEffect(() => {
    const video = ref.current
    if (!video || !src) return
    const seek = () => {
      if (!Number.isFinite(video.duration) || video.seeking) return
      if (video.readyState >= 2 && video.videoWidth > 0) setPainted(true)
      const target = Math.min(video.duration - 1 / 60, wanted.current * video.duration)
      if (Math.abs(video.currentTime - target) > .013) video.currentTime = target
    }
    sync.current = seek
    video.addEventListener('loadedmetadata', seek)
    video.addEventListener('loadeddata', seek)
    video.addEventListener('seeked', seek)
    video.src = src
    return () => {
      video.removeEventListener('loadedmetadata', seek)
      video.removeEventListener('loadeddata', seek)
      video.removeEventListener('seeked', seek)
      video.removeAttribute('src')
      video.load()
    }
  }, [src])

  useEffect(() => {
    wanted.current = clamp(progress)
    sync.current()
  }, [progress])

  if (!src) return null
  return <video ref={ref} className="film" muted playsInline preload="auto" disablePictureInPicture
    aria-hidden="true" onError={() => setPainted(false)} style={{ opacity: painted ? 1 : 0 }} />
}
