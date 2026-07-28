import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import Button from '../components/Button'
import ParallaxLayer from '../components/ParallaxLayer'

export default function HomeHero() {
  const reduced = useReducedMotion()

  return (
    <section className="hero">
      <div className="hero__noise" />
      <ParallaxLayer className="hero-shape hero-shape--cross" strength={-7} aria-hidden="true"><i /><i /></ParallaxLayer>
      <ParallaxLayer className="hero-shape hero-shape--coin" strength={5} aria-hidden="true"><i /></ParallaxLayer>
      <ParallaxLayer className="hero-shape hero-shape--pill" strength={9} aria-hidden="true" />
      <div className="container hero__grid">
        <motion.div className="hero__copy" initial={reduced ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75 }}>
          <p className="eyebrow"><Sparkles size={15} /> Independent mobile game studio</p>
          <h1>Creating Playful Worlds <em>Where Fun Evolves</em></h1>
          <p className="hero__lead">Dizzoo Studios is an independent mobile game studio crafting colourful, engaging, and accessible games for players around the world.</p>
          <div className="hero__actions"><Button to="/games">Explore Our Games</Button><Button to="/about" variant="secondary">Meet the Studio</Button></div>
          <div className="hero__note"><span>Designed in New Delhi</span><span>Made for players everywhere</span></div>
        </motion.div>
        <div className="hero-visual" role="img" aria-label="A playful illustrated mobile game world">
          <ParallaxLayer className="hero-visual__halo" strength={-5} aria-hidden="true" />
          <ParallaxLayer className="hero-visual__phone-wrap" strength={6}>
            <div className="hero-visual__phone">
            <span className="hero-visual__speaker" />
            <div className="hero-visual__sky"><i /><i /><i /></div>
            <div className="hero-visual__world">
              <span className="hill hill--one" /><span className="hill hill--two" />
              <span className="character"><b>•</b><b>•</b><i /></span>
            </div>
          </div>
          </ParallaxLayer>
          <motion.div className="float-card float-card--top" animate={reduced ? {} : { y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }}>Original ideas<br /><strong>Thoughtful play</strong></motion.div>
          <motion.div className="float-card float-card--bottom" animate={reduced ? {} : { y: [0, 7, 0] }} transition={{ duration: 5, repeat: Infinity }}>Mobile first<br /><strong>Player focused</strong></motion.div>
        </div>
      </div>
    </section>
  )
}
