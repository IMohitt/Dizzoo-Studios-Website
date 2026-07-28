import { ArrowRight, Code2, Palette, TestTube2 } from 'lucide-react'
import Button from '../components/Button'
import Reveal from '../components/Reveal'

const disciplines = [
  { label: 'Developers', icon: Code2 },
  { label: 'Artists & designers', icon: Palette },
  { label: 'QA & community', icon: TestTube2 },
]

export default function CareersPreview() {
  return (
    <section className="section careers-preview">
      <div className="container careers-preview__grid">
        <Reveal className="careers-preview__copy">
          <p className="eyebrow">Build with us</p>
          <h2>Help shape the next playful experience.</h2>
          <p>We’re interested in thoughtful developers, designers, artists, testers, and problem-solvers who care about how games feel—not just how they look.</p>
          <div className="careers-preview__actions"><Button to="/careers">View careers</Button><Button to="/contact" variant="secondary">Introduce yourself</Button></div>
        </Reveal>
        <Reveal className="discipline-stack" delay={0.1}>
          {disciplines.map(({ label, icon: Icon }, index) => (
            <div className="discipline-card" key={label}>
              <span><Icon /></span><strong>{label}</strong><small>0{index + 1}</small><ArrowRight aria-hidden="true" />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
