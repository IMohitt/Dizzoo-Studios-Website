import { motion } from 'framer-motion'
import Button from '../components/Button'
import Seo from '../components/Seo'

export default function PlaceholderPage({ eyebrow, title, copy }) {
  return (
    <motion.section className="page-hero" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <Seo title={title} description={copy} />
      <div className="container page-hero__inner"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{copy}</p><Button to="/">Back home</Button></div>
    </motion.section>
  )
}
