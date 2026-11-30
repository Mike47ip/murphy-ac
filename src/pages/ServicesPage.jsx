import PageHeader from '../components/ui/PageHeader.jsx'
import ServicesSection from '../components/services/ServicesSection.jsx'
import ProcessTimeline from '../components/ProcessTimeline.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export default function ServicesPage() {
  useDocumentTitle('Services')
  return (
    <>
      <PageHeader title="Sales, installation and maintenance.">
        One team from the first survey to the yearly service, so there is always one number to call.
      </PageHeader>
      <ServicesSection withHead={false} />
      <ProcessTimeline />
      <CtaBand />
    </>
  )
}
