import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import Button from './ui/Button.jsx'
import Reveal from './ui/Reveal.jsx'
import { serviceOptions } from '../data/content.js'

const fieldCls =
  'w-full rounded-2xl border-[1.5px] border-line bg-surface px-4 py-3 transition focus:border-cyan-deep focus:outline-none focus:ring-4 focus:ring-cyan/35'

/**
 * Optional prefill via router state, e.g. navigate('/contact', { state: { service, message } }).
 * Set VITE_FORM_ENDPOINT in .env to POST submissions to Formspree, Getform or your own API.
 */
export default function ContactForm() {
  const { state } = useLocation()
  const [values, setValues] = useState({
    name: '',
    phone: '',
    email: '',
    service: state?.service ?? serviceOptions[0],
    message: state?.message ?? '',
  })
  const [error, setError] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | sent

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (!values.name.trim()) return setError('Enter your name so we know who to ask for.')
    if (!values.phone.trim() && !values.email.trim()) return setError('Add a phone number or email so we can reply.')
    setError('')
    setStatus('sending')
    try {
      const endpoint = import.meta.env.VITE_FORM_ENDPOINT
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        })
        if (!res.ok) throw new Error('Request failed')
      }
      setStatus('sent')
    } catch {
      setStatus('idle')
      setError("That didn't send. Check your connection and try again, or call us.")
    }
  }

  return (
    <Reveal delay={0.1} className="rounded-[30px] border border-line bg-bg p-8">
      {status === 'sent' ? (
        <div className="px-4 py-10 text-center" role="status">
          <svg viewBox="0 0 72 72" className="mx-auto mb-4 h-[72px] w-[72px]" fill="none" stroke="var(--cyan-deep)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle className="draw-circle" cx="36" cy="36" r="30" />
            <path className="draw-tick" d="M23 37l9 9 18-20" />
          </svg>
          <h3 className="mb-1 text-[1.8rem]">Request sent</h3>
          <p className="text-muted">Thanks. We&rsquo;ll call you within one working day to book your survey.</p>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-[.95rem] font-semibold">Name</label>
              <input id="name" autoComplete="name" value={values.name} onChange={set('name')} className={fieldCls} required />
            </div>
            <div>
              <label htmlFor="phone" className="mb-1.5 block text-[.95rem] font-semibold">Phone</label>
              <input id="phone" type="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} className={fieldCls} />
            </div>
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-[.95rem] font-semibold">Email</label>
            <input id="email" type="email" autoComplete="email" value={values.email} onChange={set('email')} className={fieldCls} />
          </div>
          <div>
            <label htmlFor="service" className="mb-1.5 block text-[.95rem] font-semibold">What do you need?</label>
            <select id="service" value={values.service} onChange={set('service')} className={fieldCls}>
              {serviceOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block text-[.95rem] font-semibold">Anything we should know?</label>
            <textarea
              id="message"
              value={values.message}
              onChange={set('message')}
              placeholder="Room size, number of rooms, preferred dates"
              className={`${fieldCls} min-h-[110px] resize-y`}
            />
          </div>
          <p role="alert" className="min-h-[1.4em] font-medium text-heat">{error}</p>
          <Button type="submit" variant="dark" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Request my free quote'}
          </Button>
        </form>
      )}
    </Reveal>
  )
}
