<script setup>
import {onBeforeUnmount, reactive, ref, watch} from 'vue';
const props = defineProps({t: Function, authorized: Boolean, canWrite: Boolean});
const open = ref(false), loading = ref(false), pending = ref(false), ready = ref(false), feedback = ref('');
const state = reactive({enabled: false, available: false, sessionHours: 12, updatedAt: ''});
let epoch = 0, controller = null;
function reset() { epoch++; controller?.abort(); ready.value = false; loading.value = false; pending.value = false; feedback.value = ''; }
watch(() => props.authorized, value => { reset(); if (value && open.value) void load(); });
async function request(options = {}) {
  controller?.abort(); controller = new AbortController();
  const response = await fetch('/api/admin/lliurex/settings', {credentials: 'same-origin', cache: 'no-store', signal: controller.signal, ...options});
  if (!response.ok) throw new Error('lliurex_settings_failed');
  return response.json();
}
function apply(data) {
  state.enabled = Boolean(data.enabled);
  state.available = Boolean(data.available);
  state.sessionHours = Number(data.session_hours) || 12;
  state.updatedAt = data.updated_at || '';
  ready.value = true;
}
async function load() {
  if (!props.authorized || pending.value || loading.value) return;
  const version = epoch; loading.value = true; feedback.value = '';
  try { const data = await request(); if (version === epoch) apply(data); }
  catch { if (version === epoch) { ready.value = false; feedback.value = 'lliurexSettings.error'; } }
  finally { if (version === epoch) loading.value = false; }
}
async function save() {
  if (!props.canWrite || pending.value || loading.value || !ready.value) return;
  const version = epoch; pending.value = true; feedback.value = '';
  try {
    const data = await request({method: 'PUT', headers: {'Content-Type': 'application/json', 'X-Commons-Lliurex': '1'}, body: JSON.stringify({enabled: state.enabled})});
    if (version === epoch) { apply(data); feedback.value = 'lliurexSettings.saved'; }
  } catch { if (version === epoch) feedback.value = 'lliurexSettings.error'; }
  finally { if (version === epoch) pending.value = false; }
}
function toggle(event) { open.value = event.target.open; if (open.value && !ready.value) void load(); }
onBeforeUnmount(reset);
</script>
<template>
  <section class="panel" data-lliurex-settings>
    <details @toggle="toggle">
      <summary><strong>{{ t('lliurexSettings.title') }}</strong></summary>
      <p>{{ t('lliurexSettings.help') }}</p>
      <p v-if="!authorized">{{ t('lliurexSettings.signIn') }}</p>
      <button type="button" class="secondary" data-lliurex-settings-refresh :disabled="!authorized || loading || pending" @click="load">{{ t('login.refresh') }}</button>
      <p v-if="loading" role="status">{{ t('lliurexSettings.loading') }}</p>
      <p v-if="feedback" role="status" data-lliurex-settings-feedback>{{ t(feedback) }}</p>
      <form v-if="authorized && ready" @submit.prevent="save">
        <fieldset :disabled="!canWrite || loading || pending" class="teacher-fields">
          <label><input v-model="state.enabled" data-lliurex-enabled type="checkbox"> {{ t('lliurexSettings.enable') }}</label>
          <p>{{ t('lliurexSettings.sessionHours', {hours: state.sessionHours}) }}</p>
          <p v-if="!state.available" class="alert" data-lliurex-unavailable>{{ t('lliurexSettings.unavailable') }}</p>
          <p class="hint">{{ t('lliurexSettings.security') }}</p>
          <button type="submit" data-lliurex-settings-save>{{ t('lliurexSettings.save') }}</button>
        </fieldset>
      </form>
    </details>
  </section>
</template>
