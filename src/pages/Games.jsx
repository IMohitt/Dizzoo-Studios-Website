import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Gamepad2, Layers3, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { gameFilters, games } from '../data/games'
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

function matchesFilter(game, filter) {
  if (filter === 'All') return true

  const terms = [
    game.genre,
    game.status,
    ...(Array.isArray(game.categories) ? game.categories : []),
  ]
    .filter(Boolean)
    .map((term) => String(term).toLowerCase())

  if (filter === 'In Development') {
    return terms.some((term) => term.includes('development'))
  }

  return terms.some((term) => term.includes(filter.toLowerCase()))
}

function GameArtwork({ game }) {
  const initialSource = getAssetSource(game.icon)
  const [source, setSource] = useState(initialSource)

  return (
    <div className="portfolio-game-card__art" aria-hidden="true">
      <span className="portfolio-game-card__shape portfolio-game-card__shape--one" />
      <span className="portfolio-game-card__shape portfolio-game-card__shape--two" />
      <div className="portfolio-game-card__icon">
        {source ? (
          <img src={source} alt="" onError={() => setSource(null)} />
        ) : (
          <Gamepad2 strokeWidth={1.6} />
        )}
      </div>
      <span className="portfolio-game-card__monogram">
        {game.title
          .split(/\s+/)
          .slice(0, 2)
          .map((word) => word[0])
          .join('')}
      </span>
    </div>
  )
}

function PortfolioCard({ game, reduced }) {
  const platforms = getPlatforms(game)
  const description = game.shortDescription || game.description

  return (
    <motion.article
      className="portfolio-game-card"
      style={{
        '--game-accent': game.accent || '#ef654f',
        '--game-accent-secondary': game.secondaryAccent || '#111a2e',
      }}
      layout={!reduced}
      initial={reduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }}
      transition={{ duration: reduced ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        className="portfolio-game-card__link"
        to={`/games/${game.slug}`}
        aria-label={`View ${game.title}`}
      >
        <GameArtwork game={game} />
        <div className="portfolio-game-card__body">
          <div className="portfolio-game-card__meta">
            <span>{game.genre || 'Mobile game'}</span>
            <span className="portfolio-game-card__status">{game.status || 'Coming soon'}</span>
          </div>
          <h2>{game.title}</h2>
          <p>{description}</p>
          <div className="portfolio-game-card__footer">
            <span>{platforms.join(' · ')}</span>
            <span className="portfolio-game-card__action">
              View game <ArrowUpRight size={17} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}

export default function Games() {
  const reduced = useReducedMotion()
  const [activeFilter, setActiveFilter] = useState('All')
  const filteredGames = useMemo(
    () => games.filter((game) => matchesFilter(game, activeFilter)),
    [activeFilter],
  )
  const liveGames = games.filter(
    (game) => String(game.status || '').toLowerCase() === 'available',
  ).length

  return (
    <motion.div
      className="games-page"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduced ? undefined : { opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.35 }}
    >
      <Seo
        title="Games"
        description="Explore colourful arcade, puzzle, and casual mobile games from Dizzoo Studios."
      />

      <section className="games-hero" aria-labelledby="games-page-title">
        <div className="container games-hero__inner">
          <motion.div
            className="games-hero__copy"
            initial={reduced ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow">Our games</p>
            <h1 id="games-page-title">
              Tiny taps.
              <br />
              <em>Big moments.</em>
            </h1>
            <p>
              From quick arcade challenges to thoughtful puzzles, every Dizzoo Studios
              game is built around a clear idea, a satisfying loop, and a little
              unexpected joy.
            </p>
          </motion.div>

          <motion.div
            className="games-hero__visual"
            aria-hidden="true"
            initial={reduced ? false : { opacity: 0, scale: 0.94, rotate: 3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: reduced ? 0 : 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="games-hero__tile games-hero__tile--large">
              <Gamepad2 />
            </div>
            <div className="games-hero__tile games-hero__tile--small">
              <Sparkles />
            </div>
            <div className="games-hero__tile games-hero__tile--wide">
              <Layers3 />
            </div>
            <span className="games-hero__dot games-hero__dot--one" />
            <span className="games-hero__dot games-hero__dot--two" />
          </motion.div>

          <div className="games-hero__facts" aria-label="Portfolio overview">
            <span>
              <strong>{games.length}</strong>
              Games and concepts
            </span>
            <span>
              <strong>{liveGames}</strong>
              Released titles
            </span>
            <span>
              <strong>3</strong>
              Playful genres
            </span>
          </div>
        </div>
      </section>

      <section className="games-library" aria-labelledby="games-library-title">
        <div className="container">
          <div className="games-library__heading">
            <div>
              <p className="eyebrow">Choose your next world</p>
              <h2 id="games-library-title">Explore the collection</h2>
            </div>
            <p>
              Browse released games and the ideas currently taking shape inside the
              studio.
            </p>
          </div>

          <div className="game-filters" role="group" aria-label="Filter games by category">
            {gameFilters.map((filter) => (
              <motion.button
                type="button"
                key={filter}
                className={`game-filter${activeFilter === filter ? ' game-filter--active' : ''}`}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                whileHover={reduced ? undefined : { y: -2 }}
                whileTap={reduced ? undefined : { scale: 0.98 }}
              >
                {filter}
              </motion.button>
            ))}
          </div>

          <p className="games-library__result-count" aria-live="polite">
            Showing {filteredGames.length} {filteredGames.length === 1 ? 'game' : 'games'}
          </p>

          <motion.div className="portfolio-game-grid" layout={!reduced}>
            <AnimatePresence initial={false} mode="popLayout">
              {filteredGames.map((game) => (
                <PortfolioCard key={game.id || game.slug} game={game} reduced={reduced} />
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredGames.length === 0 && (
            <div className="games-library__empty">
              <Gamepad2 aria-hidden="true" />
              <h2>No games in this lane yet.</h2>
              <p>Try another filter or check back as our portfolio grows.</p>
              <button type="button" onClick={() => setActiveFilter('All')}>
                Show all games
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="games-page-cta">
        <div className="container games-page-cta__inner">
          <div>
            <p className="eyebrow">More worlds are loading</p>
            <h2>Follow the studio journey.</h2>
          </div>
          <p>
            New prototypes, polished updates, and playful experiments are always in
            progress at Dizzoo Studios.
          </p>
          <Link className="games-page-cta__link" to="/contact">
            Talk to the studio <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </motion.div>
  )
}
