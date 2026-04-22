<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer id="visit" class="bg-crust-900 text-crust-50">
    <div
      class="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8"
    >
      <div class="lg:col-span-2">
        <p class="flex items-center gap-2 text-xl font-extrabold">
          <span aria-hidden="true">🍕</span> Pizza
          <span class="text-tomato-500">Palace</span>
        </p>
        <p class="mt-4 max-w-sm text-sm text-crust-50/70">
          Wood-fired artisan pizza, delivered to your door. Open seven days a
          week, 11am–11pm.
        </p>
      </div>

      <div>
        <p class="text-xs font-semibold uppercase tracking-widest text-crust-50/50">
          Visit
        </p>
        <address class="mt-3 not-italic text-sm leading-relaxed text-crust-50/80">
          48 Forno Street<br />
          Brooklyn, NY 11201<br />
          <a href="tel:+15551234567" class="hover:text-tomato-500"
            >+1 (555) 123-4567</a
          >
        </address>
      </div>

      <div>
        <p class="text-xs font-semibold uppercase tracking-widest text-crust-50/50">
          Hours
        </p>
        <ul class="mt-3 space-y-1 text-sm text-crust-50/80">
          <li>Mon–Thu · 11am – 10pm</li>
          <li>Fri–Sat · 11am – 11pm</li>
          <li>Sunday · 12pm – 9pm</li>
        </ul>
      </div>
    </div>

    <div class="border-t border-white/10">
      <p class="mx-auto max-w-6xl px-4 py-6 text-xs text-crust-50/50 sm:px-6 lg:px-8">
        © {{ currentYear }} Pizza Palace. All rights reserved.
      </p>
    </div>
  </footer>
</template>
