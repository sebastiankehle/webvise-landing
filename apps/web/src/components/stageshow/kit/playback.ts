import { createContext } from 'react'

/** Playback a host page controls from outside the scene, for pause and
 * restart buttons (WCAG 2.2.2). Paused, a stage shows its still, as under
 * reduced motion; unpaused it plays from the start. `run` counts restarts.
 * Timers and SVGs can finish a short sequence once, then rest. */
export const Playback = createContext<{
  paused: boolean
  run: number
  mode: 'still' | 'once' | 'full'
}>({ paused: false, run: 0, mode: 'full' })
