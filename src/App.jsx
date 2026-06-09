import { useEffect, useMemo, useState } from 'react'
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
  scene6: [24.2, 25.3],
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
  const [elapsed, setElapsed] = useState(0)
  const scene = useMemo(() => getScene(elapsed), [elapsed])

  useEffect(() => {
    const startedAt = Date.now()
    const timer = setInterval(() => {
      setElapsed((Date.now() - startedAt) / 1000)
    }, 100)

    return () => clearInterval(timer)
  }, [])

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
              text="To the most beautiful person I know"
            />
          )}

          {scene === 'scene3' && (
            <SceneMessage
              key="message-2"
              className="birthday-message"
              text="Happy Birthday Sreejaaaaaa!"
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
              You are genuinely such a joyball that it&apos;s amusing.
              {'\n'}Hope you had a great day and a wonderful year ahead.
              {'\n'}consider call me when you see this.
              {'\n'}Happy Birthday once again!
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
