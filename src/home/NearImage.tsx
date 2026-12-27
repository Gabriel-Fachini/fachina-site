import { useEffect, useRef, useState, type ComponentProps } from 'react'

// Browsers can fetch even lazy images several screens ahead. Keep the layout
// (and keyboard targets) in the document, but wait for the approaching scene.
export function NearImage({ src, ...rest }: ComponentProps<'img'>) {
  const node = useRef<HTMLImageElement>(null)
  const [near, setNear] = useState(() => !('IntersectionObserver' in window))
  useEffect(() => {
    if (near) return
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) setNear(true)
    }, { rootMargin: '240px 0px' })
    observer.observe(node.current!)
    return () => observer.disconnect()
  }, [near])
  return <img {...rest} ref={node} src={near ? src : undefined} />
}
