import PageHeader from '../components/ui/PageHeader.jsx'
import ContactForm from '../components/ContactForm.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import { site } from '../data/site.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export default function ContactPage() {
  useDocumentTitle('Contact')
  return (
    <>
      <PageHeader title="Tell us about your room.">
        We reply within one working day, usually sooner. For a breakdown, call and we&rsquo;ll pick up.
      </PageHeader>
      <section className="section-pad">
        <div className="wrap grid items-start gap-[clamp(2rem,6vw,5rem)] md:grid-cols-[1fr_1.1fr]">
          <Reveal className="grid gap-6">
            <div>
              <small className="block text-[.9rem] text-muted">Call</small>
              <a href={site.phoneHref} className="font-display text-[1.6rem] font-bold tracking-tight hover:text-cyan-deep">
                {site.phone}
              </a>
            </div>
            <div>
              <small className="block text-[.9rem] text-muted">Email</small>
              <a href={`mailto:${site.email}`} className="font-display text-[1.6rem] font-bold tracking-tight hover:text-cyan-deep">
                {site.email}
              </a>
            </div>
            <div>
              <small className="block text-[.9rem] text-muted">Hours</small>
              <span>{site.hours}</span>
            </div>
          </Reveal>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
