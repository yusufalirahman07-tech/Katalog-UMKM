import { merchants } from './data/merchant';
import { MerchantList } from './components/MerchantList';

export function App() {
  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Direktori Mitra UMKM</h1>
        <p>Temukan toko dan pengrajin lokal terpercaya di sekitar Anda</p>
      </header>

      <MerchantList merchants={merchants} />
    </main>
  );
}

export default App;