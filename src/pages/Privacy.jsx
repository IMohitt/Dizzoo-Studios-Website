import { motion, useReducedMotion } from 'framer-motion'
import { AlertTriangle, ArrowUpRight, FileCheck2, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import { privacyPolicy } from '../data/privacyPolicy'
import '../styles/legal.css'

export default function Privacy() {
  const reduced = useReducedMotion()

  return (
    <motion.div
      className="privacy-page"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduced ? undefined : { opacity: 0 }}
    >
      <Seo
        title="Privacy Policy"
        description="Privacy policy framework for Dizzoo Studios games, website enquiries, advertising, analytics, and player support."
      />

      <header className="privacy-hero">
        <div className="container privacy-hero__grid">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.65 }}
          >
            <p className="eyebrow"><ShieldCheck size={15} /> Privacy at Dizzoo Studios</p>
            <h1>Clear information should be part of good play.</h1>
            <p>{privacyPolicy.introduction}</p>
          </motion.div>
          <motion.div
            className="privacy-status"
            initial={reduced ? false : { opacity: 0, rotate: 3, scale: 0.96 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: reduced ? 0 : 0.65, delay: 0.08 }}
          >
            <FileCheck2 aria-hidden="true" />
            <span>Document status</span>
            <strong>{privacyPolicy.status}</strong>
            <small>{privacyPolicy.lastUpdated}</small>
          </motion.div>
        </div>
      </header>

      <section className="privacy-content">
        <div className="container privacy-layout">
          <aside className="privacy-nav">
            <p>On this page</p>
            <nav aria-label="Privacy policy sections">
              {privacyPolicy.sections.map((section, index) => (
                <a href={`#${section.id}`} key={section.id}>
                  <span>{String(index + 1).padStart(2, '0')}</span>{section.title}
                </a>
              ))}
            </nav>
          </aside>

          <div className="privacy-sections">
            <div className="policy-notice" role="note">
              <AlertTriangle aria-hidden="true" />
              <div>
                <strong>Complete before publication</strong>
                <p>Replace every prompt with verified practices for the website and each released game, then obtain appropriate legal review.</p>
              </div>
            </div>

            {privacyPolicy.sections.map((section, index) => (
              <Reveal key={section.id}>
                <article className="policy-section" id={section.id}>
                  <span className="policy-section__number">{String(index + 1).padStart(2, '0')}</span>
                  <h2>{section.title}</h2>
                  <p>{section.summary}</p>
                  <h3>Final policy should confirm</h3>
                  <ul>
                    {section.prompts.map((prompt) => <li key={prompt}>{prompt}</li>)}
                  </ul>
                </article>
              </Reveal>
            ))}

            <div className="privacy-contact">
              <div><p className="eyebrow">Questions</p><h2>Need to contact the studio?</h2></div>
              <Link to="/contact">Open contact page <ArrowUpRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
