import { motion, useReducedMotion } from 'framer-motion'
import {
  Apple,
  ArrowLeft,
  ArrowRight,
  Gamepad2,
  Image as ImageIcon,
  LifeBuoy,
  LockKeyhole,
  Play,
  Smartphone,
} from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Seo from '../components/Seo'
import { games } from '../data/games'
import { siteConfig } from '../data/siteConfig'
import '../styles/games.css'

function getAssetSource(asset) {
  if (typeof asset === 'string') return asset
  return asset?.src || asset?.url || asset?.image || null
}

function getPlatforms(game) {
  const value = game.platforms ?? game.platform
  if (Array.isArray(value)) return value.filter(Boolean)
  return value ? [value] : ['Mobile']
}

function StoreButton({ href, store }) {
  const isGoogle = store === 'Google Play'
  const Icon = isGoogle ? Play : Apple

  if (!href) {
    return (
      <span className="game-store-button game-store-button--disabled" aria-disabled="true">
        <Icon size={23} aria-hidden="true" />
        <span>
          <small>Link coming soon</small>
          {store}
        </span>
      </span>
    )
  }

  return (
    <a
      className="game-store-button"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Get the game on ${store} (opens in a new tab)`}
    >
      <Icon size={23} aria-hidden="true" />
      <span>
        <small>{isGoogle ? 'Get it on' : 'Download on the'}</small>
        {store}
      </span>
    </a>
  )
}

function DetailArtwork({ game }) {
  const [source, setSource] = useState(getAssetSource(game.icon))

  return (
    <div className="game-detail-art" aria-hidden="true">
      <span className="game-detail-art__orbit game-detail-art__orbit--one" />
      <span className="game-detail-art__orbit game-detail-art__orbit--two" />
      <span className="game-detail-art__shape game-detail-art__shape--one" />
      <span className="game-detail-art__shape game-detail-art__shape--two" />
      <div className="game-detail-art__icon">
        {source ? (
          <img src={source} alt="" onError={() => setSource(null)} />
        ) : (
          <Gamepad2 strokeWidth={1.5} />
        )}
      </div>
      <span className="game-detail-art__label">{game.genre || 'Mobile game'}</span>
    </div>
  )
}

function ScreenshotCard({ screenshot, index, gameTitle, reduced }) {
  const initialSource = getAssetSource(screenshot)
  const [source, setSource] = useState(initialSource)
  const suppliedAlt =
    typeof screenshot === 'object' ? screenshot?.alt || screenshot?.label : null
  const caption =
    typeof screenshot === 'object' ? screenshot?.caption || screenshot?.label : null

  return (
    <motion.figure
      className="game-screenshot"
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : index * 0.06 }}
    >
      {source ? (
        <img
          src={source}
          alt={suppliedAlt || `${gameTitle} gameplay screenshot ${index + 1}`}
          onError={() => setSource(null)}
        />
      ) : (
        <div className="game-screenshot__placeholder" role="img" aria-label={`${gameTitle} screenshot coming soon`}>
          <ImageIcon aria-hidden="true" />
          <span>Gameplay preview</span>
          <strong>{String(index + 1).padStart(2, '0')}</strong>
        </div>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </motion.figure>
  )
}

function GameNotFound({ reduced }) {
  return (
    <motion.section
      className="game-detail-not-found"
      initial={reduced ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Seo
        title="Game not found"
        description="That game is not currently part of the Dizzoo Studios portfolio."
        noIndex
      />
      <div className="container game-detail-not-found__inner">
        <span className="game-detail-not-found__icon">
          <Gamepad2 aria-hidden="true" />
        </span>
        <p className="eyebrow">Lost level</p>
        <h1>This game wandered off-map.</h1>
        <p>
          The title you are looking for is not in our current collection. Head back to
          the games library to find another world.
        </p>
        <Link to="/games">
          <ArrowLeft size={18} aria-hidden="true" />
          Explore all games
        </Link>
      </div>
    </motion.section>
  )
}

export default function GameDetail() {
  const { slug } = useParams()
  const reduced = useReducedMotion()
  const game = games.find((item) => String(item.slug) === String(slug))

  if (!game) return <GameNotFound reduced={reduced} />

  const screenshots =
    Array.isArray(game.screenshots) && game.screenshots.length
      ? game.screenshots
      : [null, null, null]
  const platforms = getPlatforms(game)
  const description = game.description || game.shortDescription
  const nextGame = games[(games.indexOf(game) + 1) % games.length]

  return (
    <motion.div
      className="game-detail"
      style={{
        '--game-accent': game.accent || '#ef654f',
        '--game-accent-secondary': game.secondaryAccent || '#111a2e',
      }}
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduced ? undefined : { opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.35 }}
    >
      <Seo
        title={game.title}
        description={`${description} Discover ${game.title} from Dizzoo Studios.`}
        structuredData={{
          '@type': 'VideoGame',
          name: game.title,
          description,
          genre: game.genre,
          gamePlatform: platforms,
          url: `${siteConfig.domain}/games/${game.slug}`,
          publisher: { '@id': `${siteConfig.domain}/#organization` },
        }}
      />

      <section className="game-detail-hero" aria-labelledby="game-detail-title">
        <div className="container">
          <nav className="game-breadcrumb" aria-label="Breadcrumb">
            <Link to="/games">
              <ArrowLeft size={16} aria-hidden="true" />
              All games
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{game.title}</span>
          </nav>

          <div className="game-detail-hero__grid">
            <motion.div
              className="game-detail-hero__copy"
              initial={reduced ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="game-detail-hero__tags">
                <span>{game.genre || 'Mobile game'}</span>
                <span>{game.status || 'Coming soon'}</span>
              </div>
              <h1 id="game-detail-title">{game.title}</h1>
              {game.tagline && <p className="game-detail-hero__tagline">{game.tagline}</p>}
              <p className="game-detail-hero__description">{description}</p>

              <div className="game-detail-hero__stores" aria-label="Game download links">
                <StoreButton href={game.googlePlayUrl} store="Google Play" />
                <StoreButton href={game.appStoreUrl} store="App Store" />
              </div>
            </motion.div>

            <motion.div
              className="game-detail-hero__artwork"
              initial={reduced ? false : { opacity: 0, scale: 0.93, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: reduced ? 0 : 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <DetailArtwork game={game} />
            </motion.div>
          </div>

          <div className="game-detail-meta">
            <div>
              <Gamepad2 aria-hidden="true" />
              <span>
                <small>Genre</small>
                {game.genre || 'Mobile game'}
              </span>
            </div>
            <div>
              <Smartphone aria-hidden="true" />
              <span>
                <small>Platforms</small>
                {platforms.join(' · ')}
              </span>
            </div>
            <div>
              <span className="game-detail-meta__status-dot" aria-hidden="true" />
              <span>
                <small>Status</small>
                {game.status || 'Coming soon'}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="game-gallery" aria-labelledby="game-gallery-title">
        <div className="container">
          <div className="game-gallery__heading">
            <div>
              <p className="eyebrow">Inside the game</p>
              <h2 id="game-gallery-title">A closer look at play.</h2>
            </div>
            <p>
              Preview the visual world, satisfying interactions, and mobile-first
              moments that shape {game.title}.
            </p>
          </div>

          <div className="game-gallery__track">
            {screenshots.map((screenshot, index) => (
              <ScreenshotCard
                key={
                  typeof screenshot === 'object' && screenshot?.id
                    ? screenshot.id
                    : `${getAssetSource(screenshot) || 'placeholder'}-${index}`
                }
                screenshot={screenshot}
                index={index}
                gameTitle={game.title}
                reduced={reduced}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="game-player-links" aria-labelledby="player-links-title">
        <div className="container game-player-links__inner">
          <div>
            <p className="eyebrow">For players</p>
            <h2 id="player-links-title">Need a hand?</h2>
            <p>
              Find game support or learn how Dizzoo Studios handles player data and
              privacy.
            </p>
          </div>
          <div className="game-player-links__cards">
            <Link to={`/support?game=${game.slug}`}>
              <LifeBuoy aria-hidden="true" />
              <span>
                <strong>Player support</strong>
                Help with gameplay, access, or technical issues.
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link to="/privacy">
              <LockKeyhole aria-hidden="true" />
              <span>
                <strong>Privacy</strong>
                Read our privacy information for players.
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {nextGame && nextGame.slug !== game.slug && (
        <section className="game-next">
          <Link
            className="container game-next__inner"
            to={`/games/${nextGame.slug}`}
            style={{
              '--next-accent': nextGame.accent || '#ef654f',
            }}
          >
            <span>
              <small>Up next</small>
              {nextGame.title}
            </span>
            <span className="game-next__arrow">
              <ArrowRight aria-hidden="true" />
            </span>
          </Link>
        </section>
      )}
    </motion.div>
  )
}
