import { Link } from 'react-router-dom'

export default function Logo({ light = false }) {
  return (
    <Link className={`logo ${light ? 'logo--light' : ''}`} to="/" aria-label="Dizzoo Studios home">
      <span className="logo__mark" aria-hidden="true"><i /><i /></span>
      <span>Dizzoo <strong>Studios</strong></span>
    </Link>
  )
}
