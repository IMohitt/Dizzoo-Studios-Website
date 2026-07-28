import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleHelp,
  Gamepad2,
  Image as ImageIcon,
  LoaderCircle,
  SearchCheck,
  Settings2,
  Smartphone,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Seo from '../components/Seo'
import { faqs } from '../data/faqs'
import { games } from '../data/games'
import { submitNetlifyForm } from '../utils/submitNetlifyForm'
import '../styles/contact-support.css'

const preparationSteps = [
  {
    icon: SearchCheck,
    title: 'Reproduce it',
    copy: 'Try the issue once more and note the last action you took.',
  },
  {
    icon: Settings2,
    title: 'Check the details',
    copy: 'Find your device, operating system, and game version.',
  },
  {
    icon: ImageIcon,
    title: 'Add a visual',
    copy: 'Include a screenshot link when it helps explain the issue.',
  },
]

function FaqItem({ item, index, isOpen, onToggle, reduced }) {
  const triggerId = `support-faq-trigger-${index}`
  const panelId = `support-faq-panel-${index}`

  return (
    <article className={`support-faq${isOpen ? ' support-faq--open' : ''}`}>
      <h3>
        <button
          id={triggerId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span>{item.question}</span>
          <ChevronDown aria-hidden="true" />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            className="support-faq__panel"
            role="region"
            aria-labelledby={triggerId}
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={reduced ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <p>{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  )
}

export default function Support() {
  const reduced = useReducedMotion()
  const [searchParams] = useSearchParams()
  const requestedGame = searchParams.get('game') || ''
  const validRequestedGame = useMemo(
    () => (games.some((game) => game.slug === requestedGame) ? requestedGame : ''),
    [requestedGame],
  )
  const [selectedGame, setSelectedGame] = useState(validRequestedGame)
  const [openFaq, setOpenFaq] = useState(0)
  const [submitState, setSubmitState] = useState('idle')

  useEffect(() => {
    setSelectedGame(validRequestedGame)
  }, [validRequestedGame])

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (submitState === 'submitting') return

    const form = event.currentTarget
    setSubmitState('submitting')

    try {
      await submitNetlifyForm('game-support', new FormData(form))

      form.reset()
      setSelectedGame(validRequestedGame)
      setSubmitState('success')
    } catch {
      setSubmitState('error')
    }
  }

  return (
    <motion.div
      className="contact-support-page support-page"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduced ? undefined : { opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.35 }}
    >
      <Seo
        title="Player Support"
        description="Find answers and send a game support request to Dizzoo Studios."
      />

      <section className="cs-hero support-hero" aria-labelledby="support-title">
        <div className="container cs-hero__grid">
          <motion.div
            className="cs-hero__copy"
            initial={reduced ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow">Player support</p>
            <h1 id="support-title">
              Let’s get you back to <em>playing.</em>
            </h1>
            <p>
              Check the quick answers below or send us the useful details about your
              game, device, and issue.
            </p>
          </motion.div>

          <motion.div
            className="support-hero__visual"
            aria-hidden="true"
            initial={reduced ? false : { opacity: 0, scale: 0.94, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              duration: reduced ? 0 : 0.72,
              delay: reduced ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="support-hero__ring support-hero__ring--one" />
            <span className="support-hero__ring support-hero__ring--two" />
            <div className="support-hero__controller">
              <Gamepad2 />
              <span>Player one</span>
              <strong>We’re here to help</strong>
            </div>
          </motion.div>

          <div className="cs-hero__location support-hero__note">
            <CircleHelp aria-hidden="true" />
            <span>
              <small>Useful details make a difference</small>
              Game · Device · OS · Version
            </span>
          </div>
        </div>
      </section>

      <section className="support-faq-section" aria-labelledby="support-faq-title">
        <div className="container support-faq-layout">
          <div className="support-faq-intro">
            <p className="eyebrow">Quick answers</p>
            <h2 id="support-faq-title">Start with the common questions.</h2>
            <p>
              These answers cover downloads, issue reports, and working with Dizzoo
              Studios.
            </p>
          </div>
          <div className="support-faq-list">
            {faqs.length > 0 ? (
              faqs.map((item, index) => (
                <FaqItem
                  key={item.question}
                  item={item}
                  index={index}
                  isOpen={openFaq === index}
                  onToggle={() => setOpenFaq(openFaq === index ? -1 : index)}
                  reduced={reduced}
                />
              ))
            ) : (
              <p className="support-faq-list__empty">
                Support answers will be added here as they become available.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="support-prep" aria-labelledby="support-prep-title">
        <div className="container">
          <div className="cs-section-heading cs-section-heading--inverse">
            <div>
              <p className="eyebrow">Before you send</p>
              <h2 id="support-prep-title">Three details that help us help you.</h2>
            </div>
            <p>
              A clear report makes it easier to understand, reproduce, and investigate
              the problem.
            </p>
          </div>
          <div className="support-prep__grid">
            {preparationSteps.map(({ icon: Icon, title, copy }, index) => (
              <motion.article
                key={title}
                initial={reduced ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: reduced ? 0 : 0.45,
                  delay: reduced ? 0 : index * 0.07,
                }}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="support-form-section" aria-labelledby="support-form-title">
        <div className="container support-form-layout">
          <div className="support-form-aside">
            <p className="eyebrow">Report an issue</p>
            <h2 id="support-form-title">Share the useful details.</h2>
            <p>
              Please describe what happened, what you expected, and whether you can
              reproduce it.
            </p>
            <div className="support-form-aside__note">
              <Smartphone aria-hidden="true" />
              <p>
                <strong>Privacy reminder</strong>
                Do not include passwords, payment details, or other sensitive
                information in your report or screenshot link.
              </p>
            </div>
          </div>

          <form
            id="game-support-form"
            className="cs-form"
            name="game-support"
            method="POST"
            action="/"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="form-name" value="game-support" />
            <p className="cs-honeypot" aria-hidden="true">
              <label>
                Do not fill this field
                <input name="bot-field" tabIndex="-1" autoComplete="off" />
              </label>
            </p>

            <div className="cs-form__row">
              <label>
                <span>Name <b aria-hidden="true">*</b></span>
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                />
              </label>
              <label>
                <span>Email <b aria-hidden="true">*</b></span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </label>
            </div>

            <label>
              <span>Game <b aria-hidden="true">*</b></span>
              <select
                name="game"
                value={selectedGame}
                onChange={(event) => setSelectedGame(event.target.value)}
                required
              >
                <option value="" disabled>Select a Dizzoo Studios game</option>
                {games.map((game) => (
                  <option key={game.slug} value={game.slug}>{game.title}</option>
                ))}
              </select>
            </label>

            <div className="cs-form__row cs-form__row--three">
              <label>
                <span>Device <b aria-hidden="true">*</b></span>
                <input
                  name="device"
                  type="text"
                  placeholder="e.g. Pixel 9"
                  required
                />
              </label>
              <label>
                <span>Operating system <b aria-hidden="true">*</b></span>
                <input
                  name="os"
                  type="text"
                  placeholder="e.g. Android 16"
                  required
                />
              </label>
              <label>
                <span>Game version</span>
                <input
                  name="gameVersion"
                  type="text"
                  placeholder="e.g. 1.2.0"
                />
              </label>
            </div>

            <label>
              <span>Problem description <b aria-hidden="true">*</b></span>
              <textarea
                name="problemDescription"
                rows="8"
                placeholder="What happened? What did you expect? Can you reproduce it?"
                required
              />
            </label>

            <label>
              <span>Screenshot URL</span>
              <input
                name="screenshotUrl"
                type="url"
                inputMode="url"
                placeholder="https://…"
              />
              <small className="cs-form__help">
                Optional. Paste a link to an image you have chosen to share.
              </small>
            </label>

            <label className="cs-form__consent">
              <input name="consent" type="checkbox" value="yes" required />
              <span>
                I consent to Dizzoo Studios using this information to investigate and
                respond to my support request. <b aria-hidden="true">*</b>
              </span>
            </label>

            <div className="cs-form__footer">
              <button type="submit" disabled={submitState === 'submitting'}>
                {submitState === 'submitting' ? (
                  <>
                    <LoaderCircle className="cs-form__spinner" size={18} aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send support request <ArrowUpRight size={17} aria-hidden="true" />
                  </>
                )}
              </button>
              <p>Required fields are marked with an asterisk.</p>
            </div>

            <div className="cs-form__status" aria-live="polite">
              {submitState === 'success' && (
                <p className="cs-form__status--success" role="status">
                  <Check size={18} aria-hidden="true" />
                  Thanks — your support request has been sent.
                </p>
              )}
              {submitState === 'error' && (
                <p className="cs-form__status--error" role="alert">
                  We could not send the request. Please check your connection and try
                  again.
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </motion.div>
  )
}
