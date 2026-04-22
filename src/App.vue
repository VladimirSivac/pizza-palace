<script setup lang="ts">
import { ref } from 'vue'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import MenuSection from './components/MenuSection.vue'
import StorySection from './components/StorySection.vue'
import FooterSection from './components/FooterSection.vue'
import CartDrawer from './components/CartDrawer.vue'

const cartOpen = ref(false)

const openCart = () => {
  cartOpen.value = true
}

const closeCart = () => {
  cartOpen.value = false
}
</script>

<template>
  <div class="min-h-screen bg-crust-50 text-crust-900">
    <NavBar :on-open-cart="openCart" />
    <main>
      <HeroSection />
      <MenuSection />
      <StorySection />
    </main>
    <FooterSection />
    <CartDrawer :open="cartOpen" :on-close="closeCart" />
  </div>
</template>
