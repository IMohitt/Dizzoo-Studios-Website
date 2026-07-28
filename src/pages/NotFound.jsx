import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, Gamepad2, Map, RotateCcw } from 'lucide-react'
import Button from '../components/Button'
import Seo from '../components/Seo'
import '../styles/not-found.css'

export default function NotFound() {
  const reduced = useReducedMotion()

  return (
    <motion.section
      className="lost-level"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduced ? undefined : { opacity: 0 }}
    >
      <Seo
        title="Level Not Found"
        description="This page is outside the current Dizzoo Studios game map."
        noIndex
      />
      <div className="lost-level__grid" aria-hidden="true" />
      <div className="container lost-level__layout">
        <motion.div
          className="lost-level__copy"
          initial={reduced ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.65 }}
        >
          <p className="eyebrow"><Map size={15} /> Level 404</p>
          <h1>This path wandered <em>off-map.</em></h1>
          <p>The page you were looking for is not part of this world. Return to the studio or choose another game to continue.</p>
          <div className="lost-level__actions">
            <Button to="/" icon={false}><ArrowLeft size={17} aria-hidden="true" /> Return home</Button>
            <Button to="/games" variant="secondary" icon={false}>Browse games <Gamepad2 size={17} aria-hidden="true" /></Button>
          </div>
        </motion.div>

        <motion.div
          className="lost-console"
          aria-label="Lost level game screen showing error 404"
          role="img"
          initial={reduced ? false : { opacity: 0, scale: 0.92, rotate: 4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: reduced ? 0 : 0.75, delay: 0.06 }}
        >
          <div className="lost-console__screen">
            <span className="lost-console__cloud lost-console__cloud--one" />
            <span className="lost-console__cloud lost-console__cloud--two" />
            <div className="lost-console__score"><span>Error</span><strong>404</strong></div>
            <span className="lost-console__island" />
            <span className="lost-console__player"><i /><i /></span>
            <span className="lost-console__flag">?</span>
          </div>
          <div className="lost-console__controls">
            <span className="lost-console__dpad"><i /><i /></span>
            <span className="lost-console__speaker"><i /><i /><i /><i /></span>
            <span className="lost-console__buttons"><i /><i /></span>
          </div>
          <div className="lost-console__restart"><RotateCcw size={14} /> Find another route</div>
        </motion.div>
      </div>
    </motion.section>
  )
}
