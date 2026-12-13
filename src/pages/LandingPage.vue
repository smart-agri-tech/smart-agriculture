<script setup lang="ts">
import { computed } from 'vue';
import { LANDING } from '@/i18n/landing';
import { KEY_DATES } from '@/lib/compliance';
import { useLang } from '@/composables/useLang';
import ContactForm from '@/components/ContactForm.vue';
import LangSwitch from '@/components/LangSwitch.vue';
import SiteFooter from '@/components/SiteFooter.vue';

const { lang } = useLang();
const t = computed(() => LANDING[lang.value]);

// The console lives on its own domain.
const appUrl = import.meta.env.VITE_FIELD_LOG_APP_URL || 'https://app.smart-agriculture.tech';

const navIds = ['problem', 'how', 'impact', 'pilot', 'team', 'contact'] as const;

// Days to the pesticide e-record date; the date lives once, in the compliance key dates.
const phytoAt = KEY_DATES.find(d => d.id === 'phyto-electronic')!.at;
const daysToPhyto = Math.ceil((Date.parse(phytoAt) - Date.now()) / 86_400_000);

const initials = (name: string) => name.split(' ').map(w => w[0]).join('');
</script>

<template>
  <div class="min-h-screen bg-[#f7f7f5] text-gray-900 font-sans">
    <header class="fixed top-0 left-0 right-0 z-50 bg-[#f7f7f5]/80 backdrop-blur-sm border-b border-gray-200">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        <RouterLink to="/" class="flex items-center gap-2 font-bold text-lg tracking-tight shrink-0">
          <img src="/logo-smart-agri.svg" alt="" class="w-7 h-7 object-contain shrink-0" />
          <span>{{ t.brand }}</span>
        </RouterLink>
        <nav class="hidden lg:flex items-center gap-6 text-sm text-gray-600">
          <a v-for="id in navIds" :key="id" :href="`#${id}`" class="hover:text-black transition-colors">{{ t.nav[id] }}</a>
        </nav>
        <div class="flex items-center gap-2 sm:gap-3 shrink-0">
          <LangSwitch />
          <a :href="appUrl" class="hidden sm:inline text-sm text-gray-600 hover:text-black">{{ t.login }}</a>
          <RouterLink to="/check" class="bg-black text-white text-xs sm:text-sm px-3 sm:px-5 py-2 rounded-full hover:bg-gray-800 transition-colors whitespace-nowrap">{{ t.checkBtn }}</RouterLink>
        </div>
      </div>
    </header>

    <main class="pt-14">
      <!-- 1 Hero -->
      <section class="max-w-3xl mx-auto px-6 py-24 text-center">
        <p class="text-sm text-gray-500 mb-4">{{ t.hero.eyebrow }}</p>
        <h1 class="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6">{{ t.hero.h1 }}</h1>
        <p class="text-gray-500 text-lg mb-10">{{ t.hero.sub }}</p>
        <div class="flex flex-wrap items-center justify-center gap-4">
          <RouterLink to="/check" class="bg-black text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">{{ t.hero.cta1 }}</RouterLink>
          <a href="#pilot" class="border border-gray-300 bg-white text-gray-800 px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors">{{ t.hero.cta2 }}</a>
        </div>
      </section>

      <!-- 2 Problem -->
      <section id="problem" class="max-w-5xl mx-auto px-6 py-16">
        <p class="text-sm text-gray-500 mb-3">{{ t.problem.eyebrow }}</p>
        <h2 class="text-3xl font-bold mb-10 max-w-3xl">{{ t.problem.h2 }}</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="s in t.problem.stats" :key="s.n" class="bg-white border border-gray-200 rounded-2xl p-6">
            <div class="text-4xl font-extrabold mb-2">{{ s.n }}</div>
            <p class="text-gray-500 text-sm">{{ s.t }}</p>
          </div>
          <div class="bg-white border border-gray-200 rounded-2xl p-6">
            <div class="text-4xl font-extrabold mb-2">{{ t.problem.deadlineN(daysToPhyto) }}</div>
            <p class="text-gray-500 text-sm">{{ t.problem.deadlineT }}</p>
          </div>
        </div>
        <p class="text-xs text-gray-400 mt-4 max-w-3xl">{{ t.problem.note }}</p>
      </section>

      <!-- 3 How it works -->
      <section id="how" class="bg-white border-y border-gray-200">
        <div class="max-w-5xl mx-auto px-6 py-16">
          <p class="text-sm text-gray-500 mb-3">{{ t.how.eyebrow }}</p>
          <h2 class="text-3xl font-bold mb-10">{{ t.how.h2 }}</h2>
          <ol class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <li v-for="(s, i) in t.how.steps" :key="s.h" class="bg-[#f7f7f5] border border-gray-200 rounded-2xl p-6">
              <div class="text-sm text-gray-400 mb-2">{{ i + 1 }}</div>
              <h3 class="font-semibold text-lg mb-2">{{ s.h }}</h3>
              <p class="text-gray-500 text-sm">{{ s.p }}</p>
            </li>
          </ol>
          <p class="mt-6 text-sm font-medium">{{ t.how.langs }}</p>
          <p class="text-xs text-gray-400 mt-2">{{ t.how.note }}</p>
        </div>
      </section>

      <!-- 4 Impact -->
      <section id="impact" class="max-w-5xl mx-auto px-6 py-16">
        <p class="text-sm text-gray-500 mb-3">{{ t.impact.eyebrow }}</p>
        <h2 class="text-3xl font-bold mb-10">{{ t.impact.h2 }}</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="s in t.impact.stats" :key="s.h" class="bg-white border border-gray-200 rounded-2xl p-6">
            <div class="text-4xl font-extrabold mb-1">{{ s.n }}</div>
            <h3 class="font-semibold mb-2">{{ s.h }}</h3>
            <p class="text-gray-500 text-sm">{{ s.t }}</p>
          </div>
        </div>
        <p class="mt-6 font-medium">{{ t.impact.coop }}</p>
        <p class="text-xs text-gray-400 mt-2">{{ t.impact.note }}</p>
      </section>

      <!-- 5 Regulation -->
      <section id="rules" class="bg-white border-y border-gray-200">
        <div class="max-w-5xl mx-auto px-6 py-16">
          <p class="text-sm text-gray-500 mb-3">{{ t.rules.eyebrow }}</p>
          <h2 class="text-3xl font-bold mb-8">{{ t.rules.h2 }}</h2>
          <div class="overflow-x-auto">
            <table class="w-full text-sm text-left min-w-[640px]">
              <thead>
                <tr class="text-gray-500 border-b border-gray-200">
                  <th v-for="c in t.rules.cols" :key="c" class="py-2 pr-4 font-medium">{{ c }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="r in t.rules.rows" :key="r[1]" class="border-b border-gray-100">
                  <td v-for="(cell, i) in r" :key="i" class="py-3 pr-4" :class="i === 1 ? 'font-medium' : 'text-gray-600'">{{ cell }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="text-xs text-gray-400 mt-4">{{ t.rules.note }}</p>
        </div>
      </section>

      <!-- 6 Check CTA -->
      <section id="check" class="max-w-5xl mx-auto px-6 py-16">
        <div class="bg-black text-white rounded-3xl px-8 py-12 text-center">
          <p class="text-sm text-gray-400 mb-3">{{ t.check.eyebrow }}</p>
          <h2 class="text-3xl font-bold mb-4">{{ t.check.h2 }}</h2>
          <p class="text-gray-300 max-w-xl mx-auto mb-8">{{ t.check.p }}</p>
          <RouterLink to="/check" class="inline-block bg-white text-black px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors">{{ t.check.btn }}</RouterLink>
        </div>
      </section>

      <!-- 7 Pilot and pricing -->
      <section id="pilot" class="bg-white border-y border-gray-200">
        <div class="max-w-5xl mx-auto px-6 py-16">
          <p class="text-sm text-gray-500 mb-3">{{ t.pilot.eyebrow }}</p>
          <h2 class="text-3xl font-bold mb-4">{{ t.pilot.h2 }}</h2>
          <p class="text-gray-500 max-w-2xl mb-10">{{ t.pilot.p }}</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div v-for="p in t.pilot.plans" :key="p.h" class="bg-[#f7f7f5] border border-gray-200 rounded-2xl p-6">
              <div class="text-4xl font-extrabold mb-1">{{ p.n }}</div>
              <h3 class="font-semibold mb-2">{{ p.h }}</h3>
              <p class="text-gray-500 text-sm">{{ p.t }}</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-4 mt-8">
            <a :href="`${appUrl}/register`" class="bg-black text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">{{ t.pilot.cta }}</a>
            <a href="#contact" class="border border-gray-300 bg-white text-gray-800 px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors">{{ t.pilot.cta2 }}</a>
          </div>
          <p class="text-xs text-gray-400 mt-4">{{ t.pilot.note }}</p>
        </div>
      </section>

      <!-- 8 Team -->
      <section id="team" class="max-w-5xl mx-auto px-6 py-16">
        <p class="text-sm text-gray-500 mb-3">{{ t.team.eyebrow }}</p>
        <h2 class="text-3xl font-bold mb-10">{{ t.team.h2 }}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="p in t.team.people" :key="p.name" class="bg-white border border-gray-200 rounded-2xl p-6">
            <div class="w-12 h-12 rounded-full bg-gray-900 text-white grid place-items-center font-bold mb-4" aria-hidden="true">{{ initials(p.name) }}</div>
            <h3 class="font-semibold">{{ p.name }}</h3>
            <p class="text-sm text-gray-900 mb-2">{{ p.role }}</p>
            <p class="text-gray-500 text-sm">{{ p.t }}</p>
          </div>
        </div>
      </section>

      <!-- 9 Contact -->
      <section id="contact" class="bg-white border-t border-gray-200">
        <div class="max-w-5xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <p class="text-sm text-gray-500 mb-3">{{ t.contact.eyebrow }}</p>
            <h2 class="text-3xl font-bold mb-4">{{ t.contact.h2 }}</h2>
            <p class="text-gray-500 mb-4">{{ t.contact.p }}</p>
            <a :href="`mailto:${t.contact.email}`" class="font-medium underline">{{ t.contact.email }}</a>
            <p class="text-sm text-gray-500 mt-8">{{ t.contact.programme }}</p>
            <p class="text-xs text-gray-400 mt-1" lang="ca">{{ t.contact.funding }}</p>
          </div>
          <div class="bg-[#f7f7f5] border border-gray-200 rounded-2xl p-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>
