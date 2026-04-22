<script setup lang="ts"></script>

<template>
  <section
    id="top"
    class="relative overflow-hidden bg-gradient-to-br from-tomato-50 via-crust-50 to-crust-100"
  >
    <div
      class="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-24"
    >
      <div class="flex flex-col justify-center">
        <p
          class="inline-flex w-fit items-center gap-2 rounded-full bg-tomato-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-tomato-700"
        >
          <span aria-hidden="true">🔥</span> Wood-fired since 1998
        </p>
        <h1
          class="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-crust-900 sm:text-5xl lg:text-6xl"
        >
          Hand-tossed, wood-fired pizza
          <span class="text-tomato-600">at your door in 30 minutes.</span>
        </h1>
        <p class="mt-6 max-w-xl text-base leading-relaxed text-crust-800/80 sm:text-lg">
          Slow-fermented 72-hour dough, San Marzano tomatoes, and buffalo
          mozzarella flown in weekly. Order in a few clicks — we'll do the rest.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a
            href="#menu"
            class="inline-flex items-center justify-center rounded-full bg-tomato-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-tomato-600/20 transition hover:bg-tomato-700"
          >
            Order now
          </a>
          <a
            href="#story"
            class="inline-flex items-center justify-center rounded-full border border-crust-900/10 bg-white px-6 py-3 text-base font-semibold text-crust-900 transition hover:border-crust-900/30"
          >
            Our story
          </a>
        </div>

        <dl class="mt-10 grid max-w-md grid-cols-3 gap-6 text-sm">
          <div>
            <dt class="text-crust-800/60">Ovens</dt>
            <dd class="text-2xl font-bold text-crust-900">485°C</dd>
          </div>
          <div>
            <dt class="text-crust-800/60">Dough rise</dt>
            <dd class="text-2xl font-bold text-crust-900">72h</dd>
          </div>
          <div>
            <dt class="text-crust-800/60">Delivery</dt>
            <dd class="text-2xl font-bold text-crust-900">~30m</dd>
          </div>
        </dl>
      </div>

      <div class="relative flex items-center justify-center">
        <div
          class="absolute inset-0 -z-10 rounded-full bg-tomato-200/40 blur-3xl"
          aria-hidden="true"
        ></div>
        <div
          class="relative flex h-72 w-72 items-center justify-center rounded-full bg-gradient-to-br from-crust-100 to-tomato-100 shadow-2xl sm:h-96 sm:w-96"
        >
          <span class="text-[10rem] drop-shadow-md sm:text-[14rem]" aria-hidden="true"
            >🍕</span
          >
          <div
            class="absolute -bottom-4 -right-4 rounded-2xl bg-white px-4 py-3 shadow-lg"
          >
            <p class="text-xs uppercase tracking-widest text-crust-800/60">
              Today's special
            </p>
            <p class="text-base font-bold text-crust-900">Diavola · −20%</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
