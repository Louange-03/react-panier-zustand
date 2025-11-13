import { useState } from 'react'
import useCartStore from '../store/useCartStore'

function initials(name){ return name.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase() }

function ProductCard({ p, onAdd }){
  const [fly, setFly] = useState(false)
  const click = () => {
    onAdd(p.id)
    setFly(true)
    setTimeout(()=>setFly(false), 600)
  }
  return (
    <article className="card" style={{position:'relative'}}>
      <div className="row">
        <div className="avatar" aria-hidden>{initials(p.name)}</div>
        <div>
          <h3 style={{margin:'0 0 4px 0'}}>{p.name}</h3>
          <span className="muted">{p.price.toFixed(2)} €</span>
        </div>
      </div>
      <div style={{height:10}} />
      <button className="btn" onClick={click}>Ajouter au panier</button>
      {fly && <span className="floater">+1</span>}
    </article>
  )
}

export default function ProductList({ limit }){
  const products = useCartStore(s => s.products)
  const addToCart = useCartStore(s => s.addToCart)
  const list = typeof limit === 'number' ? products.slice(-limit) : products

  return (
    <div className="grid">
      {list.map(p => <ProductCard key={p.id} p={p} onAdd={addToCart} />)}
    </div>
  )
}
