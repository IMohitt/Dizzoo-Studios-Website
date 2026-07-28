import Button from './Button'

export default function ContactForm({ name = 'contact' }) {
  return (
    <form className="form" name={name} method="POST" data-netlify="true">
      <input type="hidden" name="form-name" value={name} />
      <label>Name<input name="name" autoComplete="name" required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      <label>Message<textarea name="message" rows="5" required /></label>
      <Button icon={false}>Send message</Button>
    </form>
  )
}
