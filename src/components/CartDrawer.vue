<script setup lang="ts">
import { ref } from 'vue'
import { useCart } from '../store/cart'

defineProps<{
  open: boolean
  onClose: () => void
}>()

const { entries, totalItems, totalPrice, addToCart, removeFromCart, clearCart } =
  useCart()

const checkoutSuccess = ref(false)

const handleCheckout = () => {
  if (entries.value.length === 0) return
  checkoutSuccess.value = true
  clearCart()
  setTimeout(() => {
    checkoutSuccess.value = false
  }, 3500)
}
</script>

<template>
  <div
    v-if="open"
    class="fixed inset-0 z-40 bg-crust-900/50 backdrop-blur-sm"
    aria-hidden="true"
    @click="onClose"
  ></div>

  <aside
    :class="[
      'fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-crust-100 bg-white shadow-2xl transition-transform duration-300 ease-out',
      open ? 'translate-x-0' : 'translate-x-full',
    ]"
    role="dialog"
    aria-modal="true"
    aria-label="Shopping cart"
  >
    <header class="flex items-center justify-between border-b border-crust-100 p-5">
      <div>
        <h2 class="text-lg font-bold text-crust-900">Your cart</h2>
        <p class="text-xs text-crust-800/60">
          {{ totalItems }} item{{ totalItems === 1 ? '' : 's' }}
        </p>
      </div>
      <button
        type="button"
        class="rounded-full p-2 text-crust-800 hover:bg-crust-100"
        aria-label="Close cart"
        @click="onClose"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          class="h-5 w-5"
        >
          <path
            fill-rule="evenodd"
            d="M4.28 4.22a.75.75 0 011.06 0L10 8.94l4.66-4.72a.75.75 0 111.07 1.05L11.06 10l4.67 4.73a.75.75 0 11-1.07 1.05L10 11.06l-4.66 4.72a.75.75 0 01-1.07-1.05L8.94 10 4.28 5.27a.75.75 0 010-1.05z"
            clip-rule="evenodd"
          />
        </svg>
      </button>
    </header>

    <div class="flex-1 overflow-y-auto p-5">
      <div
        v-if="checkoutSuccess"
        class="rounded-xl border border-basil-500/30 bg-basil-500/10 p-4 text-sm text-basil-600"
        role="status"
      >
        <p class="font-semibold">Order placed! 🎉</p>
        <p class="mt-1">
          Your pizzas will be on their way in about 30 minutes.
        </p>
      </div>

      <div v-else-if="entries.length === 0" class="py-16 text-center">
        <p class="text-5xl" aria-hidden="true">🍕</p>
        <p class="mt-4 text-sm text-crust-800/70">
          Your cart is empty. Add a pizza to get started.
        </p>
      </div>

      <ul v-else class="space-y-4">
        <li
          v-for="entry in entries"
          :key="entry.pizza.id"
          class="flex items-center gap-4 rounded-xl border border-crust-100 p-3"
        >
          <div
            class="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-crust-100 text-3xl"
            aria-hidden="true"
          >
            {{ entry.pizza.emoji }}
          </div>
          <div class="flex-1">
            <p class="font-semibold text-crust-900">{{ entry.pizza.name }}</p>
            <p class="text-xs text-crust-800/60">
              ${{ entry.pizza.price.toFixed(2) }} each
            </p>
          </div>
          <div class="flex items-center gap-2">
            <button
              type="button"
              class="flex h-7 w-7 items-center justify-center rounded-full border border-crust-100 text-crust-800 hover:bg-crust-100"
              :aria-label="`Remove one ${entry.pizza.name}`"
              @click="removeFromCart(entry.pizza.id)"
            >
              −
            </button>
            <span class="w-5 text-center text-sm font-semibold">{{
              entry.qty
            }}</span>
            <button
              type="button"
              class="flex h-7 w-7 items-center justify-center rounded-full border border-crust-100 text-crust-800 hover:bg-crust-100"
              :aria-label="`Add another ${entry.pizza.name}`"
              @click="addToCart(entry.pizza)"
            >
              +
            </button>
          </div>
        </li>
      </ul>
    </div>

    <footer class="border-t border-crust-100 p-5">
      <div class="flex items-center justify-between text-sm text-crust-800/70">
        <span>Subtotal</span>
        <span class="text-lg font-extrabold text-crust-900"
          >${{ totalPrice.toFixed(2) }}</span
        >
      </div>
      <p class="mt-1 text-xs text-crust-800/50">
        Delivery calculated at checkout.
      </p>
      <button
        type="button"
        class="mt-4 flex w-full items-center justify-center rounded-full bg-tomato-600 px-4 py-3 font-semibold text-white transition hover:bg-tomato-700 disabled:cursor-not-allowed disabled:opacity-50"
        :disabled="entries.length === 0"
        @click="handleCheckout"
      >
        Checkout
      </button>
    </footer>
  </aside>
</template>
