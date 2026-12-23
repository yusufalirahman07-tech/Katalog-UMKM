import { useState } from 'react'
import { MerchantForm } from './components/MerchantForm'
import { MerchantList } from './components/MerchantList'
import type { Merchant } from './types/merchant'
import { MerchantsPage } from './pages/MerchantsPage'
import ProductsPage from './pages/ProductPage'
import { CategoriesPage } from './pages/CategoriesPage'

export function App() {
  const [merchants, setMerchants] = useState<Merchant[]>([])

  const handleAddMerchant = (newMerchantData: Omit<Merchant, 'id'>) => {
    const newMerchant: Merchant = {
      ...newMerchantData,
      id: Date.now(),
    }
    setMerchants((prev) => [...prev, newMerchant])
  }

  const openCount = merchants.filter((m) => m.is_open).length

  return (
    <main className="app-container">
      <h1>Direktori Mitra UMKM</h1>
      <MerchantForm onSubmitMerchant={handleAddMerchant} />

      <section aria-label="Daftar Mitra">
        <p className="merchant-summary">
          Menampilkan {merchants.length} mitra ({openCount} sedang buka)
        </p>
        <MerchantList merchants={merchants} />
        <MerchantsPage />
      </section>

      <hr className="section-divider" />
      <ProductsPage />

      <hr className="section-divider" />
      <CategoriesPage />
    </main>
  )
}

export default App