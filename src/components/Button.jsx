import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Button({ to, children, variant = 'primary', icon = true, className = '' }) {
  const content = <>{children}{icon && <ArrowUpRight size={17} aria-hidden="true" />}</>
  const classes = `button button--${variant} ${className}`.trim()

  return to ? (
    <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
      <Link className={classes} to={to}>{content}</Link>
    </motion.div>
  ) : (
    <motion.button className={classes} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>{content}</motion.button>
  )
}
