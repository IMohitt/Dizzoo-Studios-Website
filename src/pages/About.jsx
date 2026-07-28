import { motion, useReducedMotion } from 'framer-motion'
import {
  Brush,
  Code2,
  FlaskConical,
  Gamepad2,
  Gem,
  Heart,
  Lightbulb,
  MapPin,
  Rocket,
  Search,
  Shapes,
  Sparkles,
  Target,
  Users,
} from 'lucide-react'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Seo from '../components/Seo'
import '../styles/about.css'

const companyDescription =
  'Dizzoo Studios is a mobile game development studio focused on creating accessible, polished, and memorable interactive experiences. We combine rapid experimentation, thoughtful design, and technical expertise to turn simple ideas into games players enjoy returning to.'

const values = [
  {
    title: 'Creativity',
    copy: 'We look for the playful possibility inside every idea and give teams room to explore it.',
    icon: Sparkles,
  },
  {
    title: 'Innovation',
    copy: 'We experiment with fresh mechanics, workflows, and technology when they make play better.',
    icon: Lightbulb,
  },
  {
    title: 'Player Focus',
    copy: 'We make decisions around clarity, delight, accessibility, and respect for the player’s time.',
    icon: Heart,
  },
  {
    title: 'Collaboration',
    copy: 'Design, art, engineering, and feedback work together from the earliest playable build.',
    icon: Users,
  },
  {
    title: 'Quality',
    copy: 'We care about the details players can feel—from responsive controls to stable performance.',
    icon: Gem,
  },
  {
    title: 'Continuous Learning',
    copy: 'Every prototype, playtest, release, and conversation is a chance to improve our craft.',
    icon: FlaskConical,
  },
]

const approach = [
  {
    number: '01',
    title: 'Find the fun',
    copy: 'We define the clearest version of an idea and the player feeling it should create.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Prototype early',
    copy: 'We make the core interaction playable quickly, before complexity gets in the way.',
    icon: Shapes,
  },
  {
    number: '03',
    title: 'Listen closely',
    copy: 'Playtesting and observation help us find friction, surprises, and stronger directions.',
    icon: Gamepad2,
  },
  {
    number: '04',
    title: 'Refine with care',
    copy: 'We bring design, art, audio, and engineering together to create a confident release.',
    icon: Rocket,
  },
]

const teamDisciplines = [
  {
    title: 'Design & direction',
    icon: Gamepad2,
    accent: 'coral',
  },
  {
    title: 'Art & experience',
    icon: Brush,
    accent: 'gold',
  },
  {
    title: 'Engineering & quality',
    icon: Code2,
    accent: 'mint',
  },
]

export default function About() {
  const reduced = useReducedMotion()

  return (
    <motion.div
      className="about-page"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduced ? undefined : { opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.35 }}
    >
      <Seo
        title="About"
        description="Meet Dizzoo Studios, an independent mobile game development studio in New Delhi creating accessible, polished, and memorable games."
      />

      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero__wash" aria-hidden="true" />
        <div className="container about-hero__grid">
          <motion.div
            className="about-hero__copy"
            initial={reduced ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow">About Dizzoo Studios</p>
            <h1 id="about-title">
              We turn simple ideas into <em>playful worlds.</em>
            </h1>
            <p className="about-hero__lead">{companyDescription}</p>
            <div className="about-hero__facts" aria-label="Studio overview">
              <span>
                <strong>Independent</strong>
                Mobile game studio
              </span>
              <span>
                <strong>New Delhi</strong>
                India
              </span>
              <span>
                <strong>Player-first</strong>
                From prototype to polish
              </span>
            </div>
          </motion.div>

          <motion.div
            className="about-hero__visual"
            aria-hidden="true"
            initial={reduced ? false : { opacity: 0, scale: 0.94, rotate: 3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              duration: reduced ? 0 : 0.75,
              delay: reduced ? 0 : 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="about-orbit about-orbit--outer" />
            <div className="about-orbit about-orbit--inner" />
            <div className="about-hero__device">
              <span className="about-hero__speaker" />
              <div className="about-hero__screen">
                <span className="about-hero__sun" />
                <span className="about-hero__land about-hero__land--one" />
                <span className="about-hero__land about-hero__land--two" />
                <span className="about-hero__player">
                  <i />
                  <i />
                </span>
              </div>
            </div>
            <span className="about-hero__token about-hero__token--spark">
              <Sparkles />
            </span>
            <span className="about-hero__token about-hero__token--target">
              <Target />
            </span>
            <span className="about-hero__token about-hero__token--dot" />
          </motion.div>
        </div>
      </section>

      <section className="section about-story" aria-labelledby="studio-story-title">
        <div className="container about-story__grid">
          <Reveal className="about-story__heading">
            <p className="eyebrow">Our studio story</p>
            <h2 id="studio-story-title">A small idea can become a lasting habit.</h2>
          </Reveal>

          <Reveal className="about-story__body" delay={0.08}>
            <p className="about-story__intro">
              Dizzoo Studios is built around a simple belief: memorable games do not
              need unnecessary complexity. They need a clear reason to play, a
              satisfying rhythm, and enough character to feel unmistakably their own.
            </p>
            <p>
              From our base in New Delhi, we bring design, art, engineering, and
              testing into the same creative loop. That closeness helps us explore
              ideas quickly, learn honestly from what players do, and spend our energy
              on the details that strengthen the experience.
            </p>
            <div className="about-story__note">
              <span aria-hidden="true">✦</span>
              <p>
                Our goal is not to chase complexity. It is to discover the most
                enjoyable version of an idea and craft it well.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="about-purpose" aria-label="Our mission and vision">
        <div className="container about-purpose__grid">
          <Reveal className="about-purpose__card about-purpose__card--mission">
            <span className="about-purpose__icon" aria-hidden="true">
              <Target />
            </span>
            <p className="eyebrow">Our mission</p>
            <h2>Make games that are easy to enter and rewarding to return to.</h2>
            <p>
              We create focused mobile experiences that welcome players quickly,
              communicate clearly, and earn attention through thoughtful interaction
              rather than noise.
            </p>
          </Reveal>

          <Reveal className="about-purpose__card about-purpose__card--vision" delay={0.08}>
            <span className="about-purpose__icon" aria-hidden="true">
              <Sparkles />
            </span>
            <p className="eyebrow">Our vision</p>
            <h2>Build a studio known for playful ideas and dependable craft.</h2>
            <p>
              We want Dizzoo Studios to be a home for curious makers and a trusted
              name for players who value polished, distinctive mobile games.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section about-values" aria-label="Core values">
        <div className="about-values__rings" aria-hidden="true" />
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="What guides us"
              title="Six values behind every build."
              copy="The principles we use to shape ideas, work together, and decide when a game is ready for players."
              align="center"
              inverse
            />
          </Reveal>

          <div className="about-values__grid">
            {values.map(({ title, copy, icon: Icon }, index) => (
              <Reveal key={title} delay={index * 0.05}>
                <article className="about-value">
                  <span className="about-value__number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="about-value__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-approach" aria-label="Our development approach">
        <div className="container">
          <Reveal className="about-approach__heading">
            <SectionHeading
              eyebrow="Our development approach"
              title="Fast enough to learn. Thoughtful enough to last."
              copy="We keep the core idea visible throughout development, using each stage to answer a clear question about the player experience."
            />
          </Reveal>

          <ol className="about-approach__steps">
            {approach.map(({ number, title, copy, icon: Icon }, index) => (
              <li key={title}>
                <Reveal delay={index * 0.06}>
                  <article className="about-approach__step">
                    <div className="about-approach__step-top">
                      <span>{number}</span>
                      <Icon aria-hidden="true" />
                    </div>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section about-team" aria-label="Our team">
        <div className="container">
          <Reveal className="about-team__heading">
            <SectionHeading
              eyebrow="The team"
              title="Different disciplines. One shared playtest."
              copy="Our work comes together across design, art, engineering, and quality. Individual team profiles will be introduced here in a future update."
              align="center"
            />
          </Reveal>

          <div className="about-team__grid">
            {teamDisciplines.map(({ title, icon: Icon, accent }, index) => (
              <Reveal key={title} delay={index * 0.07}>
                <article
                  className={`about-team-card about-team-card--${accent}`}
                  aria-label={`${title} team profile placeholder`}
                >
                  <div className="about-team-card__portrait" aria-hidden="true">
                    <span className="about-team-card__halo" />
                    <span className="about-team-card__figure">
                      <i />
                      <b />
                    </span>
                    <span className="about-team-card__discipline-icon">
                      <Icon />
                    </span>
                  </div>
                  <div className="about-team-card__body">
                    <span>Team spotlight coming soon</span>
                    <h3>{title}</h3>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-delhi" aria-labelledby="delhi-title">
        <div className="container about-delhi__grid">
          <Reveal className="about-delhi__visual">
            <div className="about-map" aria-hidden="true">
              <span className="about-map__route about-map__route--one" />
              <span className="about-map__route about-map__route--two" />
              <span className="about-map__block about-map__block--one" />
              <span className="about-map__block about-map__block--two" />
              <span className="about-map__block about-map__block--three" />
              <span className="about-map__pin">
                <MapPin />
              </span>
              <span className="about-map__label">New Delhi</span>
            </div>
          </Reveal>

          <Reveal className="about-delhi__copy" delay={0.08}>
            <p className="eyebrow">
              <MapPin size={15} aria-hidden="true" /> Our home
            </p>
            <h2 id="delhi-title">Creating from New Delhi, India.</h2>
            <p>
              Dizzoo Studios brings a global outlook to mobile games from New Delhi.
              Our studio culture is designed around focused collaboration, open
              feedback, and the energy to keep experimenting.
            </p>
            <div className="about-delhi__location">
              <span>Studio location</span>
              <strong>New Delhi, India</strong>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section about-cta" aria-labelledby="about-cta-title">
        <span className="about-cta__shape about-cta__shape--one" aria-hidden="true" />
        <span className="about-cta__shape about-cta__shape--two" aria-hidden="true" />
        <Reveal className="container about-cta__inner">
          <p className="eyebrow">Build the next playful thing</p>
          <h2 id="about-cta-title">Have an idea, opportunity, or talent to share?</h2>
          <p>
            We are always open to thoughtful conversations with players, partners,
            and people who care about making great games.
          </p>
          <div className="about-cta__actions">
            <Button to="/contact">Start a conversation</Button>
            <Button to="/careers" variant="secondary">
              Explore careers
            </Button>
          </div>
        </Reveal>
      </section>
    </motion.div>
  )
}
