<script setup lang="ts">
import type { Pizza } from '../data/pizzas'

defineProps<{
  pizza: Pizza
  onAdd: (pizza: Pizza) => void
}>()

const tagStyles: Record<Pizza['tags'][number], string> = {
  veggie: 'bg-basil-500/10 text-basil-600',
  spicy: 'bg-tomato-500/10 text-tomato-700',
  classic: 'bg-crust-900/5 text-crust-800',
  new: 'bg-amber-500/10 text-amber-700',
}
</script>

<template>
  <article
    class="group flex flex-col overflow-hidden rounded-2xl border border-crust-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
  >
    <div
      class="flex h-40 items-center justify-center bg-gradient-to-br from-crust-100 to-tomato-50 text-7xl"
      aria-hidden="true"
    >
      {{ pizza.emoji }}
    </div>
    <div class="flex flex-1 flex-col p-5">
      <div class="flex items-start justify-between gap-3">
        <h3 class="text-lg font-bold text-crust-900">{{ pizza.name }}</h3>
        <span class="whitespace-nowrap text-lg font-extrabold text-tomato-600"
          >${{ pizza.price.toFixed(2) }}</span
        >
      </div>
      <p class="mt-2 text-sm leading-relaxed text-crust-800/70">
        {{ pizza.description }}
      </p>
      <div class="mt-3 flex flex-wrap gap-1.5">
        <span
          v-for="tag in pizza.tags"
          :key="tag"
          :class="[
            'rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider',
            tagStyles[tag],
          ]"
        >
          {{ tag }}
        </span>
      </div>
      <button
        type="button"
        class="mt-5 inline-flex items-center justify-center rounded-full bg-crust-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-tomato-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-tomato-500 focus-visible:ring-offset-2"
        @click="onAdd(pizza)"
      >
        Add to cart
      </button>
    </div>
  </article>
</template>
