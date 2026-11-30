import SectionHead from '../ui/SectionHead.jsx'
import SalesCard from './SalesCard.jsx'
import InstallCard from './InstallCard.jsx'
import CareCard from './CareCard.jsx'

export default function ServicesSection({ withHead = true }) {
  return (
    <section className="section-pad">
      <div className="wrap">
        {withHead && (
          <SectionHead title="Buy it, fit it, keep it running.">
            Three services under one roof, so nobody can point at someone else when something needs sorting.
          </SectionHead>
        )}
        <div className="grid gap-5 md:grid-cols-12">
          <SalesCard />
          <InstallCard />
          <CareCard />
        </div>
      </div>
    </section>
  )
}
