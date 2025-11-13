import { Link, useRouterState } from '@tanstack/react-router'
import useCartStore from '../store/useCartStore'
import { useEffect, useState } from 'react'

export default function NavBar(){
  const pathname = useRouterState({ select: s => s.location.pathname })
  const totalItems = useCartStore(s => s.cart.reduce((n, l) => n + l.quantity, 0))

  // petit pulse quand le nombre change
  const [pulse, setPulse] = useState(false)
  useEffect(() => {
    if (totalItems >= 0) { setPulse(true); const t = setTimeout(()=>setPulse(false), 350); return () => clearTimeout(t) }
  }, [totalItems])

  return (
    <div className="row">
      <div className="brand">
        <div className="logo" />
        <span>Café Shop</span>
      </div>

      <nav className="nav" style={{marginLeft:'auto'}}>
        <div className="tabs">
          <Link to="/" aria-current={pathname === '/' ? 'page' : undefined}>Home</Link>
          <Link to="/catalog" aria-current={pathname === '/catalog' ? 'page' : undefined}>Catalogues</Link>
        </div>

        <span className={`badge ${pulse ? 'pulse':''}`}>
          Panier · <b>{totalItems}</b>
        </span>
      </nav>
    </div>
  )
}
