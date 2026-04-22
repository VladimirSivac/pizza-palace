import { computed, reactive } from 'vue'
import type { Pizza } from '../data/pizzas'

type CartState = {
  items: Record<string, { pizza: Pizza; qty: number }>
}

const state = reactive<CartState>({
  items: {},
})

export function useCart() {
  const addToCart = (pizza: Pizza) => {
    const existing = state.items[pizza.id]
    if (existing) {
      existing.qty += 1
    } else {
      state.items[pizza.id] = { pizza, qty: 1 }
    }
  }

  const removeFromCart = (id: string) => {
    const existing = state.items[id]
    if (!existing) return
    existing.qty -= 1
    if (existing.qty <= 0) {
      delete state.items[id]
    }
  }

  const clearCart = () => {
    for (const key of Object.keys(state.items)) {
      delete state.items[key]
    }
  }

  const entries = computed(() => Object.values(state.items))

  const totalItems = computed(() =>
    entries.value.reduce((sum, entry) => sum + entry.qty, 0),
  )

  const totalPrice = computed(() =>
    entries.value.reduce((sum, entry) => sum + entry.qty * entry.pizza.price, 0),
  )

  return {
    entries,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    clearCart,
  }
}
