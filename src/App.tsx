// src/App.tsx
import { Routes, Route, Link, NavLink } from 'react-router-dom'
import ProductsPage from './pages/ProductsPage'
import ProductDetailPage from './pages/ProductDetail'

function AboutPage() {
  return (
    <section className="about-card" aria-labelledby="about-heading">
      <span className="about-eyebrow">Profil Katalog</span>
      <h2 id="about-heading">Tentang Mini Katalog UMKM</h2>
      <p className="about-description">
        Aplikasi kurasi produk lokal karya pengusaha UMKM Nusantara.
      </p>

      <div className="about-highlights">
        <div className="about-highlight-item">
          <strong>Kurasi Produk Lokal</strong>
          <span>
            Menampilkan ragam kuliner, kerajinan, fashion, dan hasil pertanian daerah.
          </span>
        </div>
        <div className="about-highlight-item">
          <strong>Kelola Katalog Cepat</strong>
          <span>
            Tambah produk baru, perbarui harga serta stok, dan kelola daftar dengan mudah.
          </span>
        </div>
      </div>

      <Link to="/" className="back-link">
        ← Kembali ke Beranda
      </Link>
    </section>
  )
}

function App() {
  return (
    <main className="app-container">
      <header className="app-header app-navbar">
        <div className="app-brand">
          <span className="app-badge">UMKM Indonesia</span>
          <h1>Katalog UMKM Nusantara</h1>
          <p>Etalase digital kurasi produk lokal karya pelaku usaha Nusantara.</p>
        </div>

        <nav className="app-nav" aria-label="Navigasi utama">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Daftar Produk
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Tentang Kami
          </NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/about" element={<AboutPage />} />
        {/* Rute dinamis berparameter :id */}
        <Route path="/products/:id" element={<ProductDetailPage />} />
        {/* Tangkap semua URL yang tidak dikenal */}
        <Route
          path="*"
          element={
            <p>
              Halaman tidak ditemukan. <Link to="/">Kembali ke Katalog</Link>
            </p>
          }
        />
      </Routes>
    </main>
  )
}

export default App