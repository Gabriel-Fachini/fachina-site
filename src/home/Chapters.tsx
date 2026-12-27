import { Collection } from './Collection'
import { Similar } from './Similar'
import { Memories } from './Memories'
import { Plans, Invitation } from './Plans'
import { useScenes } from './useScenes'
import './chapters.css'

export function Chapters({ en }: { en: boolean }) {
  useScenes()
  return (
    <>
      <div id="recursos">
        <Similar en={en} />
        <Memories en={en} />
        <Collection en={en} />
      </div>
      <Plans en={en} />
      <Invitation en={en} />
    </>
  )
}
