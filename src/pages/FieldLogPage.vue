<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { FIELD_LOG } from '@/i18n/fieldLog';
import { useLang } from '@/composables/useLang';
import LangSwitch from '@/components/LangSwitch.vue';
import SiteFooter from '@/components/SiteFooter.vue';

const { lang } = useLang();
const t = computed(() => FIELD_LOG[lang.value]);

// The console lives on its own domain; the bot link is shown only once a bot is configured.
const appUrl = import.meta.env.VITE_FIELD_LOG_APP_URL || 'https://app.smart-agriculture.tech';
const botUrl = import.meta.env.VITE_FIELD_LOG_BOT_URL || '';

// Hero card: a voice note being recorded, transcribed and turned into a record, on a loop.
const LOOP_MS = 8000;
const BARS = [8, 14, 20, 11, 18, 24, 10, 19, 13, 22, 9, 16, 21, 12];
const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
const elapsed = ref(reduced ? LOOP_MS * 0.9 : 0);
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const quote = computed(() => t.value.card.quote.slice(0, Math.round(t.value.card.quote.length * clamp((elapsed.value - 600) / 2600))));
const recorded = computed(() => clamp((elapsed.value - 300) / 2900));
const fieldShown = (i: number) => clamp((elapsed.value - 3400 - i * 250) / 350);
const confirmed = computed(() => clamp((elapsed.value - 4600) / 400));

let raf = 0;
onMounted(() => {
  if (reduced) return;
  let last = performance.now();
  const loop = (now: number) => {
    elapsed.value = (elapsed.value + now - last) % LOOP_MS;
    last = now;
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
});
onBeforeUnmount(() => cancelAnimationFrame(raf));
</script>

<template>
  <div class="min-h-screen bg-[#f7f7f5] text-gray-900 font-sans">
    <header class="fixed top-0 left-0 right-0 z-50 bg-[#f7f7f5]/80 backdrop-blur-sm border-b border-gray-200">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        <RouterLink to="/" class="flex items-center gap-2 font-bold text-lg tracking-tight min-w-0">
          <img src="/logo-smart-agri.svg" alt="" class="w-7 h-7 object-contain shrink-0" />
          <span class="truncate">Smart Agriculture</span>
        </RouterLink>
        <nav class="hidden md:flex items-center gap-8 text-sm text-gray-600">
          <a href="#how" class="hover:text-black transition-colors">{{ t.navHow }}</a>
          <a href="#safe" class="hover:text-black transition-colors">{{ t.navSafe }}</a>
        </nav>
        <div class="flex items-center gap-3 shrink-0">
          <LangSwitch />
          <a :href="appUrl" class="hidden sm:inline-block bg-black text-white text-sm px-5 py-2 rounded-full hover:bg-gray-800 transition-colors whitespace-nowrap">{{ t.login }}</a>
        </div>
      </div>
    </header>

    <main>
      <!-- Hero -->
      <section class="max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-16 md:pt-36 md:pb-24 grid gap-12 md:grid-cols-[minmax(0,1fr)_380px] md:items-center">
        <div>
          <div class="inline-flex items-center gap-2 border border-gray-300 bg-white text-gray-600 text-sm px-4 py-1.5 rounded-full mb-6 shadow-sm">
            <span class="w-2 h-2 rounded-full bg-[#84A12D]" />
            <span>{{ t.eyebrow }}</span>
          </div>
          <h1 class="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6">{{ t.h1 }}</h1>
          <p class="text-gray-500 text-lg mb-10 max-w-xl">{{ t.sub }}</p>
          <div class="flex flex-wrap items-center gap-4">
            <a v-if="botUrl" :href="botUrl" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
              {{ t.cta1 }} <span aria-hidden="true">→</span>
            </a>
            <a href="#how" :class="botUrl ? 'border border-gray-300 bg-white text-gray-800 hover:bg-gray-50' : 'bg-black text-white hover:bg-gray-800'" class="px-6 py-3 rounded-full text-sm font-medium transition-colors">{{ t.cta2 }}</a>
            <a :href="appUrl" class="sm:hidden border border-gray-300 bg-white text-gray-800 px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors">{{ t.login }}</a>
          </div>
        </div>

        <!-- Voice-note card (decorative) -->
        <div class="bg-white border border-gray-200 rounded-2xl shadow-md p-5 min-h-[19rem]" aria-hidden="true">
          <div class="flex items-center justify-between text-xs mb-4">
            <span class="font-mono tracking-widest text-gray-500">{{ t.card.tagline }}</span>
            <span class="bg-[#84A12D]/10 text-[#5d7320] font-semibold px-2.5 py-0.5 rounded-full">{{ t.card.tag }}</span>
          </div>
          <div class="flex items-center gap-3 bg-[#f7f7f5] rounded-xl px-3 py-2.5">
            <span class="w-9 h-9 rounded-full bg-black flex items-center justify-center shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
            </span>
            <div class="flex items-center gap-[3px] flex-1 h-6">
              <span v-for="(h, i) in BARS" :key="i" class="w-[3px] rounded-full transition-colors" :class="i / BARS.length < recorded ? 'bg-[#84A12D]' : 'bg-gray-300'" :style="{ height: h + 'px' }" />
            </div>
            <span class="font-mono text-xs text-gray-500">{{ t.card.dur }}</span>
          </div>
          <p class="mt-4 text-sm min-h-[2.75rem]" lang="es">“{{ quote }}”</p>
          <dl class="mt-3 border-t border-dashed border-gray-200 pt-3 space-y-1.5 text-sm">
            <div v-for="(f, i) in t.card.fields" :key="f[0]" class="flex justify-between gap-4" :style="{ opacity: fieldShown(i), transform: `translateY(${(1 - fieldShown(i)) * 6}px)` }">
              <dt class="text-gray-500">{{ f[0] }}</dt>
              <dd class="font-medium">{{ f[1] }}</dd>
            </div>
          </dl>
          <div class="mt-4 flex items-center gap-2 bg-[#84A12D]/10 text-[#5d7320] text-sm font-semibold rounded-xl px-3 py-2" :style="{ opacity: confirmed, transform: `scale(${0.96 + 0.04 * confirmed})` }">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg>
            {{ t.card.done }}
          </div>
        </div>
      </section>

      <!-- Problem -->
      <section class="bg-white border-y border-gray-200 py-20">
        <div class="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 class="text-3xl font-bold text-center mb-3">{{ t.probH }}</h2>
          <p class="text-gray-500 text-lg text-center mb-12">{{ t.probIntro }}</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div v-for="(p, i) in t.problems" :key="p.h" class="border rounded-2xl p-6" :class="i === 2 ? 'bg-amber-50 border-amber-200' : 'bg-[#f7f7f5] border-gray-200'">
              <h3 class="font-semibold text-lg mb-2" :class="i === 2 ? 'text-amber-800' : ''">{{ p.h }}</h3>
              <p class="text-sm" :class="i === 2 ? 'text-amber-800' : 'text-gray-500'">{{ p.p }}</p>
              <p v-if="'src' in p" class="text-xs text-amber-700 mt-3">{{ p.src }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- How it works -->
      <section id="how" class="max-w-5xl mx-auto px-4 sm:px-6 py-24">
        <h2 class="text-3xl font-bold text-center mb-12">{{ t.howH }}</h2>
        <ol class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <li v-for="(s, i) in t.steps" :key="s.h" class="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <div class="font-mono text-sm text-[#84A12D] font-bold mb-4">0{{ i + 1 }}</div>
            <h3 class="font-semibold text-lg mb-2">{{ s.h }}</h3>
            <p class="text-gray-500 text-sm">{{ s.p }}</p>
          </li>
        </ol>
      </section>

      <!-- The expert teaches the machine -->
      <section class="bg-white border-y border-gray-200 py-20">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 grid gap-10 md:grid-cols-[auto_minmax(0,1fr)] md:items-center">
          <div class="flex items-center justify-center gap-4 text-4xl sm:text-5xl font-extrabold tracking-tight" aria-hidden="true">
            <span class="text-gray-300 line-through">40 kg</span>
            <span class="text-gray-400">→</span>
            <span class="text-[#84A12D]">14 kg</span>
          </div>
          <div>
            <h2 class="text-3xl font-bold mb-4">{{ t.expH }}</h2>
            <p class="text-gray-600 text-lg mb-3">{{ t.exp }}</p>
            <p class="text-gray-500 text-sm">{{ t.expSmall }}</p>
          </div>
        </div>
      </section>

      <!-- Safe by design -->
      <section id="safe" class="max-w-5xl mx-auto px-4 sm:px-6 py-24">
        <h2 class="text-3xl font-bold text-center mb-12">{{ t.safeH }}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div v-for="q in t.safe" :key="q.h" class="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 class="font-semibold text-lg mb-2">{{ q.h }}</h3>
            <p class="text-gray-500 text-sm">{{ q.p }}</p>
          </div>
        </div>
      </section>

      <!-- Technology -->
      <section class="bg-white border-y border-gray-200 py-20">
        <div class="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 class="text-3xl font-bold text-center mb-12">{{ t.techH }}</h2>
          <dl class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div v-for="x in t.tech" :key="x.name">
              <dt class="font-semibold mb-1">{{ x.name }}</dt>
              <dd class="text-gray-500 text-sm">{{ x.role }}</dd>
            </div>
          </dl>
        </div>
      </section>

      <!-- Closing call to action -->
      <section class="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center">
        <h2 class="text-3xl font-bold mb-4">{{ t.endH }}</h2>
        <p class="text-gray-500 mb-8">{{ t.endP }}</p>
        <div class="flex flex-wrap items-center justify-center gap-4">
          <RouterLink to="/#contact" class="bg-black text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">{{ t.contact }}</RouterLink>
          <a :href="appUrl" class="border border-gray-300 bg-white text-gray-800 px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors">{{ t.login }}</a>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>
