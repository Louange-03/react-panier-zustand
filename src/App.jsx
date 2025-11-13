import { Outlet } from '@tanstack/react-router'
import NavBar from './components/NavBar'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'  // <-- important
import './index.css'

export default function App(){
  return (
    <div className="app">
      <header className="container header">
        <NavBar />
      </header>

      <main className="container">
        <Outlet />
      </main>

      {/* Afficher seulement en dev */}
      {import.meta.env.DEV && (
        <TanStackRouterDevtools position="bottom-right" />
      )}
    </div>
  )
}
