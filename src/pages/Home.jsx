import { motion } from 'framer-motion'
import { Gamepad2, Heart, Layers3, WandSparkles } from 'lucide-react'
import Button from '../components/Button'
import GameCard from '../components/GameCard'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Seo from '../components/Seo'
import { featuredGames } from '../data/games'
import CareersPreview from '../sections/CareersPreview'
import DevelopmentProcess from '../sections/DevelopmentProcess'
import HomeHero from '../sections/HomeHero'
import StudioShowcase from '../sections/StudioShowcase'

const values = [
  [WandSparkles, 'Creative gameplay', 'Simple ideas shaped into distinctive, satisfying play.'],
  [Heart, 'Player-first design', 'Clear, welcoming experiences that respect players’ time.'],
  [Layers3, 'Polished mobile craft', 'Purposeful art, responsive interaction, and reliable performance.'],
  [Gamepad2, 'Continuous experimentation', 'Prototype, learn, refine, and keep the fun at the centre.'],
]

export default function Home() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Seo description="Dizzoo Studios is an independent mobile game studio crafting colourful, thoughtful games in New Delhi, India." />
      <HomeHero />
      <section className="section games-preview">
        <div className="container">
          <Reveal><div className="section-row"><SectionHeading eyebrow="Featured games" title="Small screens. Big character." copy="Discover compact challenges, satisfying puzzles, and playful experiments shaped for mobile." /><Button to="/games" variant="secondary">Explore all games</Button></div></Reveal>
          <div className="game-grid">{featuredGames.map((game, index) => <Reveal key={game.id} delay={index * .08}><GameCard game={game} /></Reveal>)}</div>
        </div>
      </section>
      <section className="section values-section">
        <div className="container">
          <Reveal><SectionHeading eyebrow="Why Dizzoo" title="Craft with purpose. Play with joy." align="center" inverse /></Reveal>
          <div className="value-grid">{values.map(([Icon, title, copy], index) => <Reveal key={title} delay={index * .07}><article className="value-card"><Icon /><h3>{title}</h3><p>{copy}</p></article></Reveal>)}</div>
        </div>
      </section>
      <StudioShowcase />
      <DevelopmentProcess />
      <CareersPreview />
      <section className="section final-cta">
        <div className="final-cta__shape final-cta__shape--one" aria-hidden="true" />
        <div className="final-cta__shape final-cta__shape--two" aria-hidden="true" />
        <Reveal className="container final-cta__inner"><p className="eyebrow">Let’s make something memorable</p><h2>Have a game idea or want to work with us?</h2><div><Button to="/contact">Start a conversation</Button><Button to="/careers" variant="secondary">Explore careers</Button></div></Reveal>
      </section>
    </motion.div>
  )
}
