import { useEffect, useRef, useState } from 'react'

export function useAmbientSound() {
  const player = useRef<HTMLAudioElement | null>(null)
  const [enabled, setEnabled] = useState(false)
  const [failed, setFailed] = useState(false)

  function toggle() {
    if (!player.current) {
      const track = new Audio('/garden/mori-afternoon.mp3')
      track.loop = true
      track.onplay = track.onpause = () => setEnabled(!track.paused)
      track.onerror = () => {
        if (player.current !== track) return
        player.current = null
        setEnabled(false)
        setFailed(true)
      }
      player.current = track
    }

    const track = player.current
    if (!track.paused) {
      track.pause()
      return
    }

    setFailed(false)
    void track.play().catch((error) => {
      // A second tap can interrupt play() while the music is loading.
      if (error.name === 'AbortError' || player.current !== track) return
      setEnabled(false)
      setFailed(true)
    })
  }

  useEffect(() => {
    return () => {
      const track = player.current
      if (!track) return
      track.onplay = track.onpause = track.onerror = null
      track.pause()
      player.current = null
    }
  }, [])

  return { enabled, failed, toggle }
}
