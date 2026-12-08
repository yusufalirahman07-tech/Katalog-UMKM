import { merchants } from './data/merchant';
import { MerchantList } from './components/MerchantList';
import ProductCounter from './components/ProductCounter'
import UserProfile from './components/userProfile';
import ContactForm from './components/ContactForm';
import TodoList from './components/TodoList';

export function App() {
  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Direktori Mitra UMKM</h1>
        <p>Temukan toko dan pengrajin lokal terpercaya di sekitar Anda</p>
      </header>

      <MerchantList merchants={merchants} />
      <ProductCounter />
      <UserProfile />
      <ContactForm />
      <TodoList />
    </main>
  );
}

export default App;