<script setup lang="ts">
import { computed, ref } from 'vue'
import { pizzas, type Pizza } from '../data/pizzas'
import { useCart } from '../store/cart'
import PizzaCard from './PizzaCard.vue'

type Filter = 'all' | Pizza['tags'][number]

const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'classic', label: 'Classics' },
  { key: 'veggie', label: 'Veggie' },
  { key: 'spicy', label: 'Spicy' },
  { key: 'new', label: 'New' },
]

const activeFilter = ref<Filter>('all')
const { addToCart } = useCart()

const visiblePizzas = computed(() => {
  if (activeFilter.value === 'all') return pizzas
  return pizzas.filter((p) => p.tags.includes(activeFilter.value as Pizza['tags'][number]))
})
</script>

<template>
  <section id="menu" class="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
    <div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p class="text-xs font-semibold uppercase tracking-widest text-tomato-600">
          The Menu
        </p>
        <h2 class="mt-2 text-3xl font-extrabold tracking-tight text-crust-900 sm:text-4xl">
          Pick your pie
        </h2>
        <p class="mt-2 max-w-xl text-crust-800/70">
          Every pizza is hand-stretched to order and baked for 90 seconds in
          our wood-fired oven.
        </p>
      </div>

      <div
        class="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter the menu"
      >
        <button
          v-for="filter in filters"
          :key="filter.key"
          type="button"
          role="tab"
          :aria-selected="activeFilter === filter.key"
          :class="[
            'rounded-full px-4 py-1.5 text-sm font-semibold transition',
            activeFilter === filter.key
              ? 'bg-crust-900 text-white'
              : 'bg-white text-crust-800 hover:bg-crust-100',
          ]"
          @click="activeFilter = filter.key"
        >
          {{ filter.label }}
        </button>
      </div>
    </div>

    <div class="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <PizzaCard
        v-for="pizza in visiblePizzas"
        :key="pizza.id"
        :pizza="pizza"
        :on-add="addToCart"
      />
    </div>
  </section>
</template>
