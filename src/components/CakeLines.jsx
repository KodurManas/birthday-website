import { motion } from 'framer-motion'
import { getCakeShape } from './cakeShape'

const { points, lines } = getCakeShape()

function CakeLines() {
  return (
    <motion.svg
      className="cake-lines"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      aria-hidden="true"
    >
      {lines.map(([startIndex, endIndex], index) => {
        const start = points[startIndex]
        const end = points[endIndex]

        return (
          <motion.line
            key={`line-${startIndex}-${endIndex}-${index}`}
            x1={start.x}
            y1={start.y}
            x2={end.x}
            y2={end.y}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.85 }}
            transition={{ duration: 0.7, delay: index * 0.015, ease: 'easeOut' }}
          />
        )
      })}
    </motion.svg>
  )
}

export default CakeLines
