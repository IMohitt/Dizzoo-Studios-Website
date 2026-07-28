import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  MapPin,
  Send,
  Sparkles,
  Users2,
} from 'lucide-react'
import { useRef, useState } from 'react'
import Seo from '../components/Seo'
import { jobs } from '../data/jobs'
import { submitNetlifyForm } from '../utils/submitNetlifyForm'
import '../styles/careers.css'

const workPrinciples = [
  {
    icon: Sparkles,
    title: 'Make the idea playable',
    copy: 'We move from discussion to prototypes early, then let real play shape the next decision.',
  },
  {
    icon: Users2,
    title: 'Build across disciplines',
    copy: 'Design, art, engineering, QA, and community work together around the player experience.',
  },
  {
    icon: CheckCircle2,
    title: 'Polish what matters',
    copy: 'We value clear feedback, dependable performance, and the small details players can feel.',
  },
]

const fieldNames = {
  formName: 'form-name',
  honeypot: 'bot-field',
  fullName: 'fullName',
  email: 'email',
  phone: 'phone',
  role: 'role',
  experience: 'experience',
  portfolioUrl: 'portfolioUrl',
  linkedInUrl: 'linkedInUrl',
  resumeUrl: 'resumeUrl',
  coverMessage: 'coverMessage',
  consent: 'consent',
}

function RoleCard({ job, index, reduced, onApply }) {
  return (
    <motion.article
      className="career-role"
      id={`role-${job.slug}`}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: reduced ? 0 : 0.5,
        delay: reduced ? 0 : Math.min(index * 0.045, 0.18),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="career-role__topline">
        <span className="career-role__number" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="career-role__status">{job.status}</span>
      </div>

      <h3>{job.title}</h3>
      <p className="career-role__description">{job.description}</p>

      <ul className="career-role__facts" aria-label={`${job.title} role details`}>
        <li>
          <BriefcaseBusiness aria-hidden="true" />
          <span>
            <small>Department</small>
            {job.department}
          </span>
        </li>
        <li>
          <MapPin aria-hidden="true" />
          <span>
            <small>Location</small>
            {job.location}
          </span>
        </li>
        <li>
          <Users2 aria-hidden="true" />
          <span>
            <small>Work mode</small>
            {job.workMode}
          </span>
        </li>
        <li>
          <Clock3 aria-hidden="true" />
          <span>
            <small>Employment</small>
            {job.employmentType}
          </span>
        </li>
      </ul>

      <details className="career-role__details">
        <summary>
          <span>Responsibilities and requirements</span>
          <ChevronDown aria-hidden="true" />
        </summary>
        <div className="career-role__details-body">
          <div>
            <h4>What you could work on</h4>
            <ul>
              {job.responsibilities.map((responsibility) => (
                <li key={responsibility}>
                  <Check aria-hidden="true" />
                  <span>{responsibility}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>What would help you thrive</h4>
            <ul>
              {job.requirements.map((requirement) => (
                <li key={requirement}>
                  <Check aria-hidden="true" />
                  <span>{requirement}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </details>

      <button className="career-role__apply" type="button" onClick={() => onApply(job.title)}>
        Apply for this role
        <ArrowRight aria-hidden="true" />
      </button>
    </motion.article>
  )
}

export default function Careers() {
  const reduced = useReducedMotion()
  const formHeadingRef = useRef(null)
  const [selectedRole, setSelectedRole] = useState('')
  const [submission, setSubmission] = useState({ state: 'idle', message: '' })

  const selectRole = (role) => {
    setSelectedRole(role)
    setSubmission({ state: 'idle', message: '' })
    document.getElementById('career-application')?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'start',
    })
    window.setTimeout(() => formHeadingRef.current?.focus({ preventScroll: true }), reduced ? 0 : 550)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    setSubmission({ state: 'submitting', message: 'Sending your application…' })

    try {
      await submitNetlifyForm('career-application', formData)

      form.reset()
      setSelectedRole('')
      setSubmission({
        state: 'success',
        message:
          'Thank you. Your details have been sent to Dizzoo Studios for future consideration.',
      })
    } catch {
      setSubmission({
        state: 'error',
        message:
          'We could not send the form right now. Please check your connection and try again.',
      })
    }
  }

  return (
    <motion.div
      className="careers-page"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduced ? undefined : { opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.3 }}
    >
      <Seo
        title="Careers"
        description="Explore future opportunities across game development, design, art, QA, and community at Dizzoo Studios in New Delhi."
      />

      <section className="careers-hero" aria-labelledby="careers-page-title">
        <div className="container careers-hero__grid">
          <motion.div
            className="careers-hero__copy"
            initial={reduced ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow">Careers at Dizzoo Studios</p>
            <h1 id="careers-page-title">Create Games. Solve Problems. Grow With Us.</h1>
            <p>
              Join a small, curious team turning clear ideas into polished mobile
              experiences. We value people who test assumptions, share their craft, and
              care about every moment a player touches.
            </p>
            <div className="careers-hero__actions">
              <a className="career-action career-action--primary" href="#opportunities">
                Explore roles <ArrowDown aria-hidden="true" />
              </a>
              <a className="career-action career-action--secondary" href="#career-application">
                Introduce yourself <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="careers-hero__visual"
            aria-hidden="true"
            initial={reduced ? false : { opacity: 0, scale: 0.94, rotate: 3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              duration: reduced ? 0 : 0.75,
              delay: reduced ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="careers-hero__orbit careers-hero__orbit--outer" />
            <span className="careers-hero__orbit careers-hero__orbit--inner" />
            <div className="careers-hero__console">
              <span className="careers-hero__screen">
                <i />
                <i />
                <b>PLAY</b>
              </span>
              <span className="careers-hero__controls">
                <i />
                <i />
                <i />
              </span>
            </div>
            <span className="careers-hero__chip careers-hero__chip--one">IDEA</span>
            <span className="careers-hero__chip careers-hero__chip--two">TEST</span>
            <span className="careers-hero__chip careers-hero__chip--three">SHIP</span>
          </motion.div>
        </div>
      </section>

      <section className="careers-principles section" aria-labelledby="careers-principles-title">
        <div className="container careers-principles__grid">
          <div className="careers-principles__heading">
            <p className="eyebrow">How we build</p>
            <h2 id="careers-principles-title">Good games grow through shared craft.</h2>
          </div>
          <div className="careers-principles__list">
            {workPrinciples.map(({ icon: Icon, title, copy }, index) => (
              <motion.article
                key={title}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: reduced ? 0 : 0.45,
                  delay: reduced ? 0 : index * 0.07,
                }}
              >
                <span>
                  <Icon aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="career-opportunities section"
        id="opportunities"
        aria-labelledby="opportunities-title"
      >
        <div className="container">
          <div className="career-opportunities__heading">
            <div>
              <p className="eyebrow">Future opportunities</p>
              <h2 id="opportunities-title">Where could your craft fit?</h2>
            </div>
            <p>
              These profiles describe roles Dizzoo Studios may grow into; they are not
              advertised live vacancies. You can still share your work for future
              consideration.
            </p>
          </div>

          <div className="career-role-list">
            {jobs.map((job, index) => (
              <RoleCard
                key={job.id}
                job={job}
                index={index}
                reduced={reduced}
                onApply={selectRole}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        className="career-application section"
        id="career-application"
        aria-labelledby="career-application-title"
      >
        <div className="container career-application__grid">
          <div className="career-application__intro">
            <p className="eyebrow">Talent network</p>
            <h2 id="career-application-title" tabIndex="-1" ref={formHeadingRef}>
              Tell us what you want to build.
            </h2>
            <p>
              Share the role that interests you and examples of your work. We’ll keep
              the details on file for relevant future opportunities.
            </p>
            <div className="career-application__note">
              <BriefcaseBusiness aria-hidden="true" />
              <p>
                <strong>No matching role?</strong>
                Choose “General application” and tell us where you could contribute.
              </p>
            </div>
          </div>

          <form
            className="career-form"
            name="career-application"
            method="POST"
            action="/careers/?submitted=true"
            data-netlify="true"
            data-netlify-honeypot={fieldNames.honeypot}
            onSubmit={handleSubmit}
          >
            <input
              type="hidden"
              name={fieldNames.formName}
              value="career-application"
            />
            <p className="career-form__honeypot" aria-hidden="true">
              <label>
                Leave this field empty
                <input name={fieldNames.honeypot} tabIndex="-1" autoComplete="off" />
              </label>
            </p>

            <div className="career-form__row">
              <label>
                <span>
                  Full name <b aria-hidden="true">*</b>
                </span>
                <input
                  type="text"
                  name={fieldNames.fullName}
                  autoComplete="name"
                  required
                />
              </label>
              <label>
                <span>
                  Email <b aria-hidden="true">*</b>
                </span>
                <input
                  type="email"
                  name={fieldNames.email}
                  autoComplete="email"
                  inputMode="email"
                  required
                />
              </label>
            </div>

            <div className="career-form__row">
              <label>
                <span>Phone</span>
                <input
                  type="tel"
                  name={fieldNames.phone}
                  autoComplete="tel"
                  inputMode="tel"
                />
              </label>
              <label>
                <span>
                  Role <b aria-hidden="true">*</b>
                </span>
                <select
                  name={fieldNames.role}
                  value={selectedRole}
                  onChange={(event) => setSelectedRole(event.target.value)}
                  required
                >
                  <option value="">Select a role</option>
                  {jobs.map((job) => (
                    <option value={job.title} key={job.id}>
                      {job.title}
                    </option>
                  ))}
                  <option value="General application">General application</option>
                </select>
              </label>
            </div>

            <label>
              <span>
                Experience <b aria-hidden="true">*</b>
              </span>
              <select name={fieldNames.experience} defaultValue="" required>
                <option value="" disabled>
                  Select the range that best describes you
                </option>
                <option value="Student or learning">Student or learning</option>
                <option value="Less than 1 year">Less than 1 year</option>
                <option value="1–3 years">1–3 years</option>
                <option value="3–5 years">3–5 years</option>
                <option value="5+ years">5+ years</option>
              </select>
            </label>

            <div className="career-form__row">
              <label>
                <span>Portfolio URL</span>
                <input
                  type="url"
                  name={fieldNames.portfolioUrl}
                  inputMode="url"
                  placeholder="https://"
                />
              </label>
              <label>
                <span>LinkedIn URL</span>
                <input
                  type="url"
                  name={fieldNames.linkedInUrl}
                  inputMode="url"
                  placeholder="https://"
                />
              </label>
            </div>

            <label>
              <span>Resume URL</span>
              <input
                type="url"
                name={fieldNames.resumeUrl}
                inputMode="url"
                placeholder="A public Drive, Dropbox, or portfolio link"
              />
              <small>Use a link that the Dizzoo Studios team can access.</small>
            </label>

            <label>
              <span>
                Cover message <b aria-hidden="true">*</b>
              </span>
              <textarea
                name={fieldNames.coverMessage}
                rows="6"
                placeholder="Tell us about the work you enjoy, what you want to learn, and why Dizzoo Studios interests you."
                required
              />
            </label>

            <label className="career-form__consent">
              <input type="checkbox" name={fieldNames.consent} value="yes" required />
              <span>
                I consent to Dizzoo Studios using these details to review my application
                and contact me about relevant opportunities. <b aria-hidden="true">*</b>
              </span>
            </label>

            <button
              className="career-form__submit"
              type="submit"
              disabled={submission.state === 'submitting'}
            >
              {submission.state === 'submitting' ? 'Sending…' : 'Send application'}
              <Send aria-hidden="true" />
            </button>

            {submission.state !== 'idle' && (
              <p
                className={`career-form__message career-form__message--${submission.state}`}
                role={submission.state === 'error' ? 'alert' : 'status'}
                aria-live="polite"
              >
                {submission.message}
              </p>
            )}
          </form>
        </div>
      </section>
    </motion.div>
  )
}
