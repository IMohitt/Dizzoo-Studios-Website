import { Check, FlaskConical, Gem, Lightbulb, Rocket, Users } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

const process = [
  { title: 'Idea', copy: 'Find the playful hook worth exploring.', icon: Lightbulb },
  { title: 'Prototype', copy: 'Make the core interaction playable fast.', icon: FlaskConical },
  { title: 'Playtest', copy: 'Watch, listen, and learn from real play.', icon: Users },
  { title: 'Polish', copy: 'Refine feel, clarity, art, and performance.', icon: Gem },
  { title: 'Launch', copy: 'Prepare a focused, dependable release.', icon: Rocket },
  { title: 'Improve', copy: 'Keep learning after the game meets players.', icon: Check },
]

export default function DevelopmentProcess() {
  return (
    <section className="section process-section">
      <div className="container">
        <Reveal><SectionHeading eyebrow="How games take shape" title="From first spark to better play." copy="A focused loop that keeps creative instinct close to real player feedback." /></Reveal>
        <ol className="process-track">
          {process.map(({ title, copy, icon: Icon }, index) => (
            <li className="process-step" key={title}>
              <Reveal delay={index * 0.055}>
                <div className="process-step__number"><Icon size={19} /><span>{String(index + 1).padStart(2, '0')}</span></div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
