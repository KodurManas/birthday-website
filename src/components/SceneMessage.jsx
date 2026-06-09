import { motion } from 'framer-motion'

function SceneMessage({ text, className }) {
  return (
    <motion.p
      className={`scene-message ${className || ''}`.trim()}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 1.6, ease: 'easeInOut' }}
    >
      {text}
    </motion.p>
  )
}

export default SceneMessage
