import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, Router, Route, RootRoute } from '@tanstack/react-router'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import Catalog from './pages/Catalog.jsx'
import './index.css'

// Définition des routes TanStack v1
const rootRoute = new RootRoute({ component: App })

const homeRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
})

const catalogRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/catalog',
  component: Catalog,
})

// Arbre des routes
const routeTree = rootRoute.addChildren([homeRoute, catalogRoute])

// Créer le router
const router = new Router({ routeTree })

// 💡 PAS de "declare module" ici dans un projet JS

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
