import Button from './Button'

export default function GameCard({ game }) {
  return (
    <article className="game-card" style={{ '--game-accent': game.accent }}>
      <div className="game-card__art">
        <span className="game-card__orb" />
        <img src={game.icon} alt="" width="112" height="112" loading="lazy" />
      </div>
      <div className="game-card__body">
        <div className="game-card__meta">
          <span>{game.genre}</span>
          <span className={game.status === 'In Development' ? 'status status--development' : 'status'}>{game.status}</span>
        </div>
        <h3>{game.title}</h3>
        <p>{game.shortDescription || game.description}</p>
        <Button to={`/games/${game.slug}`} variant="text">View game</Button>
      </div>
    </article>
  )
}
