import { ArrowDownRight, MapPin, Shapes, Sparkles } from 'lucide-react'
import Button from '../components/Button'
import ParallaxLayer from '../components/ParallaxLayer'
import Reveal from '../components/Reveal'

const capabilities = ['Original concepts', 'Rapid prototypes', 'Mobile-first polish', 'Thoughtful iteration']

export default function StudioShowcase() {
  return (
    <section className="section studio-showcase">
      <div className="container studio-showcase__grid">
        <Reveal className="studio-showcase__visual">
          <div className="studio-board">
            <div className="studio-board__topline"><span><i /> Prototype room</span><span>New Delhi</span></div>
            <ParallaxLayer className="studio-sketch studio-sketch--one" strength={5} aria-hidden="true"><Shapes /></ParallaxLayer>
            <ParallaxLayer className="studio-sketch studio-sketch--two" strength={-7} aria-hidden="true"><Sparkles /></ParallaxLayer>
            <div className="studio-board__screen">
              <span className="screen-sun" />
              <span className="screen-island screen-island--one" />
              <span className="screen-island screen-island--two" />
              <span className="screen-player"><i /><i /></span>
            </div>
            <div className="studio-board__note">What if one tap<br />changed everything?</div>
            <div className="studio-board__controls"><i /><i /><i /></div>
          </div>
          <div className="studio-caption"><span>Ideas become playable early.</span><ArrowDownRight /></div>
        </Reveal>

        <Reveal className="studio-showcase__copy" delay={0.08}>
          <p className="eyebrow"><MapPin size={15} /> Our studio</p>
          <h2>Curious minds, building from New Delhi.</h2>
          <p>Dizzoo Studios brings design, art, code, and playtesting together around one shared question: does it feel good to play? We prototype early, listen carefully, and give promising ideas the craft they deserve.</p>
          <div className="capability-list">
            {capabilities.map((capability, index) => <span key={capability}><b>{String(index + 1).padStart(2, '0')}</b>{capability}</span>)}
          </div>
          <Button to="/about" variant="secondary">Discover our approach</Button>
        </Reveal>
      </div>
    </section>
  )
}
