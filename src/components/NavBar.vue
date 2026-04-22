<script setup lang="ts">
import { useCart } from '../store/cart'

defineProps<{
  onOpenCart: () => void
}>()

const { totalItems } = useCart()
</script>

<template>
  <header
    class="sticky top-0 z-30 border-b border-crust-100 bg-crust-50/90 backdrop-blur"
  >
    <div
      class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
    >
      <a href="#top" class="flex items-center gap-2">
        <span class="text-2xl">🍕</span>
        <span class="text-xl font-extrabold tracking-tight text-crust-900">
          Pizza <span class="text-tomato-600">Palace</span>
        </span>
      </a>

      <nav class="hidden items-center gap-8 text-sm font-medium md:flex">
        <a href="#menu" class="hover:text-tomato-600">Menu</a>
        <a href="#story" class="hover:text-tomato-600">Our Story</a>
        <a href="#visit" class="hover:text-tomato-600">Visit</a>
      </nav>

      <button
        type="button"
        class="relative inline-flex items-center gap-2 rounded-full bg-tomato-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-tomato-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-tomato-500 focus-visible:ring-offset-2"
        @click="onOpenCart"
      >
        <span aria-hidden="true">🛒</span>
        <span>Cart</span>
        <span
          v-if="totalItems > 0"
          class="ml-1 rounded-full bg-white px-2 py-0.5 text-xs font-bold text-tomato-700"
          aria-label="items in cart"
        >
          {{ totalItems }}
        </span>
      </button>
    </div>
  </header>
</template>
