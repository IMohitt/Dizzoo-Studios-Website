import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { games } from '../data/games'
import { navigation, siteConfig } from '../data/siteConfig'
import { socialLinks } from '../data/socialLinks'
import Logo from './Logo'

export default function Footer() {
  const socials = socialLinks.filter(item => item.url)
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo light />
          <p>{siteConfig.description}</p>
          <div className="footer-contact">
            <span><MapPin size={16} /> {siteConfig.location}</span>
            <a href={`mailto:${siteConfig.email}`}><Mail size={16} /> {siteConfig.email}</a>
            <span><Phone size={16} /> {siteConfig.phone}</span>
          </div>
        </div>
        <div><h2>Games</h2>{games.slice(0, 4).map(game => <Link key={game.slug} to={`/games/${game.slug}`}>{game.title}</Link>)}</div>
        <div><h2>Company</h2>{navigation.slice(2).map(item => <Link key={item.to} to={item.to}>{item.label}</Link>)}<Link to="/support">Support</Link><Link to="/privacy">Privacy</Link></div>
        <div><h2>Connect</h2>{socials.length ? socials.map(item => <a key={item.label} href={item.url}>{item.label}<ArrowUpRight size={14} /></a>) : <p className="muted">Social links coming soon.</p>}</div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Dizzoo Studios</span><span>Made with creativity at Dizzoo Studios</span></div>
    </footer>
  )
}
