import PageHeader from '../components/ui/PageHeader.jsx'
import Button from '../components/ui/Button.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export default function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <>
      <PageHeader title="That page isn't here.">The link may be old, or the address mistyped.</PageHeader>
      <section className="section-pad">
        <div className="wrap">
          <Button to="/">Back to the home page</Button>
        </div>
      </section>
    </>
  )
}
