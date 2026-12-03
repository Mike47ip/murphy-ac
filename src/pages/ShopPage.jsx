// src/pages/ShopPage.jsx  [NEW]
import PageHeader from '../components/ui/PageHeader.jsx'
import ShopSection from '../components/shop/ShopSection.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export default function ShopPage() {
  useDocumentTitle('Shop')
  return (
    <>
      <PageHeader title="Shop air conditioners.">
        NASCO and Midea split units, with installation and care plans added in the same cart.
      </PageHeader>
      <ShopSection />
      <CtaBand />
    </>
  )
}