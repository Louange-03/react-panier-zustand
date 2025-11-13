import useCartStore from '../store/useCartStore'
import { useEffect, useRef } from 'react'

export default function Cart({ sticky=false }){
  const { cart, products, addToCart, removeFromCart, clearCart, total } = useCartStore()
  const lines = cart.map(l => {
    const p = products.find(pr => pr.id === l.id)
    return p ? { ...p, quantity: l.quantity, lineTotal: p.price * l.quantity } : null
  }).filter(Boolean)

  // surligner le total quand il change
  const totalRef = useRef(null)
  useEffect(()=>{ if(totalRef.current){ totalRef.current.animate([{opacity:.6},{opacity:1}],{duration:260}) } }, [total()])

  return (
    <div className={`card ${sticky ? 'sticky':''}`}>
      <h3 style={{marginTop:0}}>Votre panier</h3>

      {lines.length === 0 ? (
        <p className="muted">Votre panier est vide.</p>
      ) : (
        <>
          {lines.map(l => (
            <div key={l.id} className="cart-line">
              <div>
                <strong>{l.name}</strong>
                <div className="muted">{l.price.toFixed(2)} €</div>
              </div>
              <div className="qty">
                <button onClick={() => removeFromCart(l.id)}>–</button>
                <span>{l.quantity}</span>
                <button onClick={() => addToCart(l.id)}>+</button>
              </div>
              <div><b>{l.lineTotal.toFixed(2)} €</b></div>
            </div>
          ))}

          <div className="row" style={{justifyContent:'space-between', marginTop:8}}>
            <button className="btn ghost" onClick={clearCart}>Vider le panier</button>
            <div ref={totalRef}><b>Total&nbsp;: {total().toFixed(2)} €</b></div>
          </div>
        </>
      )}
    </div>
  )
}
