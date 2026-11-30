import PageHeader from '../components/ui/PageHeader.jsx'
import SizeCalculator from '../components/SizeCalculator.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export default function SizingPage() {
  useDocumentTitle('Size a system')
  return (
    <>
      <PageHeader title="What size do you actually need?">
        Too small and it runs flat out all summer. Too big and it cycles on and off and leaves the room clammy. Start here,
        and we&rsquo;ll confirm at your survey.
      </PageHeader>
      <SizeCalculator withHead={false} />
      <div className="h-[clamp(4rem,8vw,6rem)]" />
      <CtaBand />
    </>
  )
}
