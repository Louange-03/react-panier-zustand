import { create } from 'zustand'
import { produce } from 'immer'

const useCartStore = create((set, get) => ({
  products: [
    { id: 1, name: 'Café', price: 3 },
    { id: 2, name: 'Thé', price: 2 },
    { id: 3, name: 'Chocolat', price: 4 },
    { id: 4, name: 'Jus d’orange', price: 3.5 },
    { id: 5, name: 'Eau minérale', price: 1.5 },
  ],
  cart: [],
  addToCart: (productId) =>
    set(produce((state) => {
      const item = state.cart.find(i => i.id === productId)
      if (item) item.quantity += 1
      else state.cart.push({ id: productId, quantity: 1 })
    })),
  removeFromCart: (productId) =>
    set(produce((state) => {
      const item = state.cart.find(i => i.id === productId)
      if (!item) return
      item.quantity -= 1
      if (item.quantity <= 0) {
        state.cart = state.cart.filter(i => i.id !== productId)
      }
    })),
  clearCart: () => set({ cart: [] }),
  total: () => {
    const { cart, products } = get()
    return cart.reduce((s, l) => {
      const p = products.find(pr => pr.id === l.id)
      return s + (p ? p.price * l.quantity : 0)
    }, 0)
  },
}))

export default useCartStore
