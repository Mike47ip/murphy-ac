// src/App.jsx  [MODIFIED: added the ShopPage import and the /shop route]
import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import SizingPage from './pages/SizingPage.jsx'
import CarePlansPage from './pages/CarePlansPage.jsx'
import ShopPage from './pages/ShopPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="shop" element={<ShopPage />} />
        <Route path="sizing" element={<SizingPage />} />
        <Route path="care-plans" element={<CarePlansPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}