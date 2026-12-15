import { useState } from 'react'
import { MerchantForm } from './components/MerchantForm'
import { MerchantList } from './components/MerchantList'
import { merchants as initialMerchants } from './data/merchant'
import type { Merchant } from './types/merchant'

export function App() {
  const [merchants, setMerchants] = useState<Merchant[]>(initialMerchants)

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
      </section>
    </main>
  )
}

export default App