import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { getCakeShape } from './cakeShape'

const createPseudoRandom = (seed) => {
  const value = Math.sin(seed * 9999.13) * 10000
  return value - Math.floor(value)
}

const createStars = (count) =>
  Array.from({ length: count }, (_, index) => ({
    x: createPseudoRandom(index + 1) * 100,
    y: createPseudoRandom((index + 1) * 2) * 100,
    size: 0.8 + createPseudoRandom((index + 1) * 3) * 2,
    twinkle: 3.5 + createPseudoRandom((index + 1) * 4) * 4,
    delay: createPseudoRandom((index + 1) * 5) * 4,
    driftX: (createPseudoRandom((index + 1) * 6) - 0.5) * 5,
    driftY: (createPseudoRandom((index + 1) * 7) - 0.5) * 5,
  }))

function Starscape({ cakeMode }) {
  const stars = useMemo(() => createStars(260), [])
  const { points } = useMemo(() => getCakeShape(), [])

  return (
    <div className="starscape" aria-hidden="true">
      {stars.map((star, index) => {
        const target = index < points.length ? points[index] : null

        return (
          <motion.div
            key={`star-${index}`}
            className="star-wrapper"
            initial={false}
            animate={{
              left: cakeMode && target ? `${target.x}%` : `${star.x}%`,
              top: cakeMode && target ? `${target.y}%` : `${star.y}%`,
            }}
            transition={{
              duration: cakeMode && target ? 3.8 : 2.4,
              ease: 'easeInOut',
            }}
          >
            <motion.span
              className="star"
              style={{
                width: `${star.size}px`,
                height: `${star.size}px`,
              }}
              animate={
                cakeMode && target
                  ? {
                      opacity: [0.45, 1, 0.55],
                      scale: [1, 1.35, 1],
                    }
                  : {
                      opacity: [0.15, 0.85, 0.2],
                      x: [0, star.driftX, 0],
                      y: [0, star.driftY, 0],
                      scale: [1, 1.3, 1],
                    }
              }
              transition={{
                duration: star.twinkle,
                repeat: Number.POSITIVE_INFINITY,
                ease: 'easeInOut',
                delay: star.delay,
              }}
            />
          </motion.div>
        )
      })}
    </div>
  )
}

export default Starscape
