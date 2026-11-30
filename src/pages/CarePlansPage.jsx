import PageHeader from '../components/ui/PageHeader.jsx'
import PlansSection from '../components/PlansSection.jsx'
import Testimonials from '../components/Testimonials.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export default function CarePlansPage() {
  useDocumentTitle('Care plans')
  return (
    <>
      <PageHeader title="Care plans, priced per system.">
        Choose a single visit, or let us look after it every year. Prices are for one indoor unit.
      </PageHeader>
      <div className="pt-16">
        <PlansSection withHead={false} />
      </div>
      <Testimonials />
    </>
  )
}
