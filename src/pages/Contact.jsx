import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ExternalLink,
  Handshake,
  Instagram,
  LifeBuoy,
  Linkedin,
  LoaderCircle,
  MapPin,
  MessageCircle,
  Users,
  Youtube,
} from 'lucide-react'
import { useState } from 'react'
import Seo from '../components/Seo'
import { siteConfig } from '../data/siteConfig'
import { socialLinks } from '../data/socialLinks'
import { submitNetlifyForm } from '../utils/submitNetlifyForm'
import '../styles/contact-support.css'

const enquiryOptions = [
  {
    label: 'Business',
    icon: BriefcaseBusiness,
    description: 'Publishing, commercial proposals, and studio partnerships.',
  },
  {
    label: 'Collaboration',
    icon: Handshake,
    description: 'Creative, technology, and production collaborations.',
  },
  {
    label: 'Support',
    icon: LifeBuoy,
    description: 'Help with one of our games or a technical issue.',
  },
  {
    label: 'Careers',
    icon: Users,
    description: 'Roles, applications, and working at Dizzoo Studios.',
  },
]

const socialIcons = {
  Instagram,
  YouTube: Youtube,
  LinkedIn: Linkedin,
}

export default function Contact() {
  const reduced = useReducedMotion()
  const [enquiryType, setEnquiryType] = useState('Business')
  const [submitState, setSubmitState] = useState('idle')
  const verifiedSocials = socialLinks.filter((item) => item.url)

  const chooseEnquiry = (label) => {
    setEnquiryType(label)
    window.requestAnimationFrame(() => {
      document.getElementById('contact-enquiry-type')?.focus()
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (submitState === 'submitting') return

    const form = event.currentTarget
    setSubmitState('submitting')

    try {
      await submitNetlifyForm('contact', new FormData(form))

      form.reset()
      setEnquiryType('Business')
      setSubmitState('success')
    } catch {
      setSubmitState('error')
    }
  }

  return (
    <motion.div
      className="contact-support-page contact-page"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduced ? undefined : { opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.35 }}
    >
      <Seo
        title="Contact"
        description="Start a business, collaboration, support, or careers conversation with Dizzoo Studios in New Delhi, India."
      />

      <section className="cs-hero contact-hero" aria-labelledby="contact-title">
        <div className="container cs-hero__grid">
          <motion.div
            className="cs-hero__copy"
            initial={reduced ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow">Start a conversation</p>
            <h1 id="contact-title">
              Let’s make something <em>memorable.</em>
            </h1>
            <p>
              Have a project, partnership, player question, or career enquiry? Tell
              us where you would like the conversation to begin.
            </p>
          </motion.div>

          <motion.div
            className="contact-hero__visual"
            aria-hidden="true"
            initial={reduced ? false : { opacity: 0, scale: 0.94, rotate: 3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              duration: reduced ? 0 : 0.72,
              delay: reduced ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="contact-hero__bubble contact-hero__bubble--one" />
            <span className="contact-hero__bubble contact-hero__bubble--two" />
            <div className="contact-hero__message">
              <MessageCircle />
              <span>Hello from</span>
              <strong>Dizzoo Studios</strong>
            </div>
          </motion.div>

          <div className="cs-hero__location">
            <MapPin aria-hidden="true" />
            <span>
              <small>Studio location</small>
              {siteConfig.location || 'New Delhi, India'}
            </span>
          </div>
        </div>
      </section>

      <section className="contact-paths" aria-labelledby="contact-paths-title">
        <div className="container">
          <div className="cs-section-heading">
            <div>
              <p className="eyebrow">Point us in the right direction</p>
              <h2 id="contact-paths-title">What can we help with?</h2>
            </div>
            <p>
              Pick a topic to prefill the form. We will use it to route your message
              to the right part of the studio.
            </p>
          </div>

          <div className="contact-path-grid">
            {enquiryOptions.map(({ label, icon: Icon, description }, index) => (
              <motion.button
                type="button"
                key={label}
                className={`contact-path-card${
                  enquiryType === label ? ' contact-path-card--selected' : ''
                }`}
                aria-pressed={enquiryType === label}
                onClick={() => chooseEnquiry(label)}
                whileHover={reduced ? undefined : { y: -5 }}
                whileTap={reduced ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.22 }}
              >
                <span className="contact-path-card__number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <Icon aria-hidden="true" />
                <strong>{label}</strong>
                <span>{description}</span>
                <span className="contact-path-card__select">
                  {enquiryType === label ? (
                    <>
                      Selected <Check size={15} aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      Choose <ArrowUpRight size={15} aria-hidden="true" />
                    </>
                  )}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-form-section" aria-labelledby="contact-form-title">
        <div className="container contact-form-layout">
          <div className="contact-form-aside">
            <p className="eyebrow">Your message</p>
            <h2 id="contact-form-title">Tell us what you have in mind.</h2>
            <p>
              A little context helps us understand your enquiry and respond with the
              right next step.
            </p>

            <div className="contact-socials">
              <h3>Follow Dizzoo Studios</h3>
              {verifiedSocials.length > 0 ? (
                <div className="contact-socials__links">
                  {verifiedSocials.map((social) => {
                    const Icon = socialIcons[social.label] || ExternalLink
                    return (
                      <a
                        key={social.label}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Icon size={18} aria-hidden="true" />
                        {social.label}
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )
                  })}
                </div>
              ) : (
                <p className="contact-socials__empty">
                  Verified social profiles will appear here when they are available.
                </p>
              )}
            </div>
          </div>

          <form
            id="contact-form"
            className="cs-form"
            name="contact"
            method="POST"
            action="/"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="form-name" value="contact" />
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

            <div className="cs-form__row">
              <label>
                <span>Company</span>
                <input
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Company or organisation"
                />
              </label>
              <label>
                <span>Enquiry type <b aria-hidden="true">*</b></span>
                <select
                  id="contact-enquiry-type"
                  name="enquiryType"
                  value={enquiryType}
                  onChange={(event) => setEnquiryType(event.target.value)}
                  required
                >
                  {enquiryOptions.map(({ label }) => (
                    <option key={label} value={label}>{label}</option>
                  ))}
                </select>
              </label>
            </div>

            <label>
              <span>Subject <b aria-hidden="true">*</b></span>
              <input
                name="subject"
                type="text"
                placeholder="A short summary"
                required
              />
            </label>

            <label>
              <span>Message <b aria-hidden="true">*</b></span>
              <textarea
                name="message"
                rows="7"
                placeholder="Share the useful details, goals, and context."
                required
              />
            </label>

            <label className="cs-form__consent">
              <input name="consent" type="checkbox" value="yes" required />
              <span>
                I consent to Dizzoo Studios using this information to respond to my
                enquiry. <b aria-hidden="true">*</b>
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
                    Send message <ArrowUpRight size={17} aria-hidden="true" />
                  </>
                )}
              </button>
              <p>Required fields are marked with an asterisk.</p>
            </div>

            <div className="cs-form__status" aria-live="polite">
              {submitState === 'success' && (
                <p className="cs-form__status--success" role="status">
                  <Check size={18} aria-hidden="true" />
                  Thanks — your message has been sent.
                </p>
              )}
              {submitState === 'error' && (
                <p className="cs-form__status--error" role="alert">
                  We could not send the form. Please check your connection and try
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
