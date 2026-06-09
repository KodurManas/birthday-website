import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Starscape from './components/Starscape'
import CakeLines from './components/CakeLines'
import SceneMessage from './components/SceneMessage'

const sceneWindows = {
  scene1: [0, 4.2],
  scene2: [4.2, 9.4],
  scene3: [9.4, 13.6],
  scene4: [13.6, 20.2],
  scene5: [20.2, 24.2],
  scene6: [24.2, 25.2],
}

const backgroundMusicSrc = '/audio/background.mp3'
const countdownSoundSrc = '/audio/countdown.mp3'
const blowSoundSrc = '/audio/blow.mp3'
const backgroundMusicVolume = 0.25
const backgroundMusicBlackoutVolume = 0.01
const backgroundMusicReturnVolume = 0.18

const createAudio = (src, { loop = false, volume = 1 } = {}) => {
  const audio = new Audio(src)
  audio.preload = 'auto'
  audio.loop = loop
  audio.volume = volume
  return audio
}

const getScene = (elapsed) => {
  if (elapsed < sceneWindows.scene1[1]) return 'scene1'
  if (elapsed < sceneWindows.scene2[1]) return 'scene2'
  if (elapsed < sceneWindows.scene3[1]) return 'scene3'
  if (elapsed < sceneWindows.scene4[1]) return 'scene4'
  if (elapsed < sceneWindows.scene5[1]) return 'scene5'
  if (elapsed < sceneWindows.scene6[1]) return 'scene6'

  return 'scene7'
}

function App() {
  const [hasStarted, setHasStarted] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const scene = useMemo(() => getScene(elapsed), [elapsed])
  const backgroundMusicRef = useRef(null)
  const countdownSoundRef = useRef(null)
  const blowSoundRef = useRef(null)
  const startedAtRef = useRef(0)
  const fadeFrameRef = useRef(null)
  const previousSceneRef = useRef(null)
  const previousCountdownRef = useRef(null)

  useEffect(() => {
    const backgroundMusic = createAudio(backgroundMusicSrc, { loop: true, volume: 0 })
    const countdownSound = createAudio(countdownSoundSrc, { volume: 0.45 })
    const blowSound = createAudio(blowSoundSrc, { volume: 0.4 })

    backgroundMusicRef.current = backgroundMusic
    countdownSoundRef.current = countdownSound
    blowSoundRef.current = blowSound

    return () => {
      if (fadeFrameRef.current !== null) {
        cancelAnimationFrame(fadeFrameRef.current)
        fadeFrameRef.current = null
      }

      ;[backgroundMusic, countdownSound, blowSound].forEach((audio) => {
        audio.pause()
        audio.removeAttribute('src')
        audio.load()
      })
    }
  }, [])

  const fadeBackgroundMusic = (targetVolume, duration) => {
    const backgroundMusic = backgroundMusicRef.current

    if (!backgroundMusic) return

    if (fadeFrameRef.current !== null) {
      cancelAnimationFrame(fadeFrameRef.current)
      fadeFrameRef.current = null
    }

    const initialVolume = backgroundMusic.volume
    const delta = targetVolume - initialVolume
    const startedAt = performance.now()

    const step = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1)
      backgroundMusic.volume = Math.max(0, Math.min(1, initialVolume + delta * progress))

      if (progress < 1) {
        fadeFrameRef.current = requestAnimationFrame(step)
        return
      }

      fadeFrameRef.current = null
    }

    fadeFrameRef.current = requestAnimationFrame(step)
  }

  const playOneShot = (audio) => {
    if (!audio) return

    audio.currentTime = 0
    audio.play().catch(() => {})
  }

  useEffect(() => {
    if (!hasStarted) return undefined

    startedAtRef.current = Date.now()

    const timer = setInterval(() => {
      setElapsed((Date.now() - startedAtRef.current) / 1000)
    }, 100)

    return () => clearInterval(timer)
  }, [hasStarted])

  useEffect(() => {
    if (!hasStarted) return

    if (scene === 'scene6' && previousSceneRef.current !== 'scene6') {
      playOneShot(blowSoundRef.current)
      fadeBackgroundMusic(backgroundMusicBlackoutVolume, 850)
    }

    if (scene === 'scene7' && previousSceneRef.current !== 'scene7') {
      fadeBackgroundMusic(backgroundMusicReturnVolume, 1700)
    }

    previousSceneRef.current = scene
  }, [hasStarted, scene])

  useEffect(() => {
    if (!hasStarted || scene !== 'scene5') {
      previousCountdownRef.current = null
      return
    }

    const countdown = 3 - Math.floor(elapsed - sceneWindows.scene5[0])

    if (countdown >= 1 && countdown <= 3 && countdown !== previousCountdownRef.current) {
      previousCountdownRef.current = countdown
      playOneShot(countdownSoundRef.current)
    }
  }, [elapsed, hasStarted, scene])

  const handleStart = () => {
    if (hasStarted) return

    setHasStarted(true)
    setElapsed(0)
    previousSceneRef.current = 'scene1'
    previousCountdownRef.current = null
    startedAtRef.current = Date.now()

    const backgroundMusic = backgroundMusicRef.current

    if (!backgroundMusic) return

    backgroundMusic.currentTime = 0
    backgroundMusic.volume = 0
    backgroundMusic
      .play()
      .then(() => {
        fadeBackgroundMusic(backgroundMusicVolume, 2000)
      })
      .catch(() => {
        fadeBackgroundMusic(backgroundMusicVolume, 2000)
      })
  }

  if (!hasStarted) {
    return (
      <main className="app app--start" role="main">
        <motion.button
          type="button"
          className="start-screen"
          onClick={handleStart}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          aria-label="Click anywhere to begin the birthday experience"
        >
          <span className="start-screen__glow" aria-hidden="true" />
          <span className="start-screen__copy">Click anywhere to begin</span>
        </motion.button>
      </main>
    )
  }

  const cakeMode = scene === 'scene4' || scene === 'scene5'
  const showStars = scene !== 'scene6' && scene !== 'scene7'
  const countdown = scene === 'scene5' ? 3 - Math.floor(elapsed - sceneWindows.scene5[0]) : null

  return (
    <main className="app" role="main" aria-live="polite">
      {showStars && <Starscape cakeMode={cakeMode} />}
      {cakeMode && <CakeLines />}

      <div className="content-layer">
        <AnimatePresence mode="wait">
          {scene === 'scene2' && (
            <SceneMessage
              key="message-1"
              text="To the most chaotic awkward unhinged diva out there"
            />
          )}

          {scene === 'scene3' && (
            <SceneMessage
              key="message-2"
              className="birthday-message"
              text="Happy Birthday Sreejaaaaaa!"
              style={{ color: '#ffd700' }}
            />
          )}
        </AnimatePresence>

        {scene === 'scene5' && (
          <div className="countdown-group">
            <motion.p
              className="scene-message"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              Blow the candle in...
            </motion.p>
            <AnimatePresence mode="wait">
              {countdown >= 1 && countdown <= 3 && (
                <motion.p
                  key={countdown}
                  className="countdown-number"
                  initial={{ opacity: 0, scale: 0.7, y: 20 }}
                  animate={{ opacity: 1, scale: 1.1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85, y: -18 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                >
                  {countdown}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        )}

        {scene === 'scene7' && (
          <motion.div
            className="final-message-wrap"
            initial={{ opacity: 0, scale: 0.85, y: 26 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', damping: 10, stiffness: 120 }}
          >
            <p className="final-message">
              You are genuinely such a joyball that it&apos;s amusing
              {'\n'}Hope you had a great day and have a wonderful year ahead
              {'\n'}Keep the same energy as always 🤙
              {'\n'}and Happy Birthday once again to you.
            </p>
            <p className="signature">
              Made with questionable programming skills and good intentions.
            </p>
          </motion.div>
        )}
      </div>
    </main>
  )
}

export default App
