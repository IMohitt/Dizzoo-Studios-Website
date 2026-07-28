import { MapPin } from 'lucide-react'
import Button from './Button'

export default function CareerCard({ job }) {
  return (
    <article className="career-card">
      <span className="career-card__status">{job.status}</span>
      <h3>{job.title}</h3>
      <p>{job.department}</p>
      <span><MapPin size={15} /> {job.location}</span>
      <Button to="/careers" variant="text">Role details</Button>
    </article>
  )
}
