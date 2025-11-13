import { Link } from '@tanstack/react-router'
import ProductList from '../components/ProductList'
import Cart from '../components/Cart'

export default function Home(){
  return (
    <>
      <section className="hero">
        <h1>Boissons à la une</h1>
        <p>Ajoutez des articles depuis la sélection ci-dessous. Tout le catalogue est disponible aussi.</p>
        <div className="row">
          <Link to="/catalog" className="btn">Voir le catalogue</Link>
          <Link to="/catalog" className="btn ghost">Commander</Link>
        </div>
      </section>

      <ProductList limit={3} />
      <h2 style={{margin:'18px 0 8px 0'}}>Panier rapide</h2>
      <Cart />
    </>
  )
}
