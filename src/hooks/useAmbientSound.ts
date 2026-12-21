import { useCallback, useEffect, useRef, useState } from 'react'

export function useAmbientSound() {
  const [enabled, setEnabled] = useState(false)
  const contextRef = useRef<AudioContext | null>(null)
  const masterRef = useRef<GainNode | null>(null)

  const ensureContext = useCallback(() => {
    if (contextRef.current) return contextRef.current

    const AudioContextClass =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext

    if (!AudioContextClass) return null

    const context = new AudioContextClass()
    const master = context.createGain()
    const filter = context.createBiquadFilter()

    master.gain.value = 0
    filter.type = 'lowpass'
    filter.frequency.value = 520
    filter.Q.value = 0.7
    filter.connect(master)
    master.connect(context.destination)

    const voices: Array<[OscillatorType, number, number]> = [
      ['sine', 55, 0.55],
      ['triangle', 110.4, 0.2],
      ['sine', 164.8, 0.06],
    ]

    for (const [type, frequency, volume] of voices) {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = type
      oscillator.frequency.value = frequency
      gain.gain.value = volume
      oscillator.connect(gain)
      gain.connect(filter)
      oscillator.start()
    }

    const lfo = context.createOscillator()
    const lfoGain = context.createGain()
    lfo.frequency.value = 0.07
    lfoGain.gain.value = 160
    lfo.connect(lfoGain)
    lfoGain.connect(filter.frequency)
    lfo.start()

    contextRef.current = context
    masterRef.current = master

    return context
  }, [])

  const enable = useCallback(async () => {
    const context = ensureContext()
    const master = masterRef.current
    if (!context || !master) return

    try {
      if (context.state === 'suspended') {
        await context.resume()
      }

      const now = context.currentTime
      master.gain.cancelScheduledValues(now)
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now)
      master.gain.linearRampToValueAtTime(0.042, now + 1.8)
      setEnabled(true)
    } catch {
      setEnabled(false)
    }
  }, [ensureContext])

  const disable = useCallback(() => {
    const context = contextRef.current
    const master = masterRef.current
    if (!context || !master) {
      setEnabled(false)
      return
    }

    const now = context.currentTime
    master.gain.cancelScheduledValues(now)
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now)
    master.gain.linearRampToValueAtTime(0, now + 0.7)
    setEnabled(false)
  }, [])

  const toggle = useCallback(() => {
    if (enabled) {
      disable()
    } else {
      void enable()
    }
  }, [disable, enable, enabled])

  useEffect(() => {
    return () => {
      void contextRef.current?.close()
      contextRef.current = null
      masterRef.current = null
    }
  }, [])

  return { enabled, enable, disable, toggle }
}
