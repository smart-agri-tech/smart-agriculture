<script setup lang="ts">
import { computed } from 'vue';
import { LANDING } from '@/i18n/landing';
import { useLang } from '@/composables/useLang';
import LangSwitch from '@/components/LangSwitch.vue';
import SiteFooter from '@/components/SiteFooter.vue';

const { lang } = useLang();
const t = computed(() => LANDING[lang.value]);

// The console lives on its own domain.
const appUrl = import.meta.env.VITE_FIELD_LOG_APP_URL || 'https://app.smart-agriculture.tech';

const navIds = ['problem', 'how', 'impact', 'pilot', 'team', 'contact'] as const;
</script>

<template>
  <div class="min-h-screen bg-[#f7f7f5] text-gray-900 font-sans">
    <header class="fixed top-0 left-0 right-0 z-50 bg-[#f7f7f5]/80 backdrop-blur-sm border-b border-gray-200">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        <RouterLink to="/" class="flex items-center gap-2 font-bold text-lg tracking-tight min-w-0">
          <img src="/logo-smart-agri.svg" alt="" class="w-7 h-7 object-contain shrink-0" />
          <span class="truncate">{{ t.brand }}</span>
        </RouterLink>
        <nav class="hidden lg:flex items-center gap-6 text-sm text-gray-600">
          <a v-for="id in navIds" :key="id" :href="`#${id}`" class="hover:text-black transition-colors">{{ t.nav[id] }}</a>
        </nav>
        <div class="flex items-center gap-3 shrink-0">
          <LangSwitch />
          <a :href="appUrl" class="hidden sm:inline text-sm text-gray-600 hover:text-black">{{ t.login }}</a>
          <RouterLink to="/check" class="bg-black text-white text-sm px-4 sm:px-5 py-2 rounded-full hover:bg-gray-800 transition-colors whitespace-nowrap">{{ t.checkBtn }}</RouterLink>
        </div>
      </div>
    </header>

    <main class="pt-14">
      <section class="max-w-3xl mx-auto px-6 py-24 text-center">
        <p class="text-sm text-gray-500 mb-4">{{ t.hero.eyebrow }}</p>
        <h1 class="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6">{{ t.hero.h1 }}</h1>
        <p class="text-gray-500 text-lg mb-10">{{ t.hero.sub }}</p>
        <div class="flex flex-wrap items-center justify-center gap-4">
          <RouterLink to="/check" class="bg-black text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">{{ t.hero.cta1 }}</RouterLink>
          <a href="#pilot" class="border border-gray-300 bg-white text-gray-800 px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors">{{ t.hero.cta2 }}</a>
        </div>
      </section>

      <!-- Step 1 skeleton: the content of each section arrives in step 2. -->
      <section id="problem" class="max-w-5xl mx-auto px-6 py-16"><h2 class="text-3xl font-bold">{{ t.sections.problem }}</h2></section>
      <section id="how" class="bg-white border-y border-gray-200"><div class="max-w-5xl mx-auto px-6 py-16"><h2 class="text-3xl font-bold">{{ t.sections.how }}</h2></div></section>
      <section id="impact" class="max-w-5xl mx-auto px-6 py-16"><h2 class="text-3xl font-bold">{{ t.sections.impact }}</h2></section>
      <section id="rules" class="bg-white border-y border-gray-200"><div class="max-w-5xl mx-auto px-6 py-16"><h2 class="text-3xl font-bold">{{ t.sections.rules }}</h2></div></section>
      <section id="check" class="max-w-5xl mx-auto px-6 py-16"><h2 class="text-3xl font-bold">{{ t.sections.check }}</h2></section>
      <section id="pilot" class="bg-white border-y border-gray-200"><div class="max-w-5xl mx-auto px-6 py-16"><h2 class="text-3xl font-bold">{{ t.sections.pilot }}</h2></div></section>
      <section id="team" class="max-w-5xl mx-auto px-6 py-16"><h2 class="text-3xl font-bold">{{ t.sections.team }}</h2></section>
      <section id="contact" class="bg-white border-t border-gray-200"><div class="max-w-5xl mx-auto px-6 py-16"><h2 class="text-3xl font-bold">{{ t.sections.contact }}</h2></div></section>
    </main>

    <SiteFooter />
  </div>
</template>
