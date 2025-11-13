import ProductList from '../components/ProductList'
import Cart from '../components/Cart'

export default function Catalog(){
  return (
    <div className="layout">
      <section>
        <h2 style={{margin:'6px 0 8px 0'}}>Catalogues</h2>
        <p className="muted" style={{marginTop:0}}>Parcourez nos boissons et ajoutez au panier.</p>
        <ProductList />
      </section>

      <aside>
        <Cart sticky />
      </aside>
    </div>
  )
}
