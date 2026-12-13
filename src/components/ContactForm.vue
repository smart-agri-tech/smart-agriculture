<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { LANDING } from '@/i18n/landing';
import { useLang } from '@/composables/useLang';
import { consentRecord } from '@/lib/legal';
import ConsentCheckbox from '@/components/ConsentCheckbox.vue';

const { lang } = useLang();
const t = computed(() => LANDING[lang.value].form);
const form = reactive({ firstName: '', lastName: '', email: '', message: '' });
const sent = ref(false);
const loading = ref(false);
const error = ref('');
const consent = ref(false);
const consentMissing = ref(false);

async function handleSubmit() {
  consentMissing.value = !consent.value;
  if (!consent.value) return;
  loading.value = true;
  error.value = '';
  try {
    const res = await fetch('https://formspree.io/f/mgaolqwq', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...form, ...consentRecord(), _subject: `New message from ${form.firstName} ${form.lastName}` }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.errors?.map((e: { message: string }) => e.message).join(', ') || 'Failed to send');
    sent.value = true;
  } catch (err) {
    error.value = (err as Error).message || t.value.failed;
  } finally {
    loading.value = false;
  }
}

const inputClass = 'w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black/10 text-gray-900';
</script>

<template>
  <div v-if="sent" class="text-center py-8">
    <p class="text-2xl font-bold mb-2">{{ t.sent }}</p>
    <p class="text-gray-500 text-sm">{{ t.sentP }}</p>
  </div>
  <form v-else class="space-y-4" @submit.prevent="handleSubmit">
    <div v-if="error" class="p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">{{ error }}</div>
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">{{ t.firstName }} <span class="text-red-400">*</span></label>
        <input v-model="form.firstName" type="text" :placeholder="t.firstNamePh" :class="inputClass" required />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">{{ t.lastName }} <span class="text-red-400">*</span></label>
        <input v-model="form.lastName" type="text" :placeholder="t.lastNamePh" :class="inputClass" required />
      </div>
    </div>
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1">{{ t.email }} <span class="text-red-400">*</span></label>
      <input v-model="form.email" type="email" :placeholder="t.emailPh" :class="inputClass" required />
    </div>
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1">{{ t.message }}</label>
      <textarea v-model="form.message" :placeholder="t.messagePh" rows="6" :class="[inputClass, 'resize-none']" />
    </div>
    <ConsentCheckbox v-model="consent" purpose="contact" :lang="lang" :invalid="consentMissing" />
    <button type="submit" :disabled="loading" class="w-full bg-black text-white py-3 rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors disabled:opacity-50">
      {{ loading ? t.sending : t.send }}
    </button>
  </form>
</template>
