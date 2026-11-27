<script setup lang="ts">
import { ref } from 'vue'

const previews = ref(true)
const sounds = ref(false)
</script>

<template>
  <fieldset class="selection-sample">
    <legend>Preferências de notificação</legend>
    <label class="choice">
      <input v-model="previews" type="checkbox" role="switch" />
      Mostrar prévias
    </label>
    <label class="choice">
      <input v-model="sounds" type="checkbox" role="switch" />
      Sons de notificação
    </label>
    <label class="choice">
      <input type="checkbox" role="switch" disabled />
      Alertas por SMS
    </label>
  </fieldset>
</template>

<style scoped src="./selection-sample.css"></style>
<style scoped>
.choice input {
  --track-width: 42px;
  --thumb-size: 16px;
  --track-inset: 4px;
  --thumb-travel: calc(var(--track-width) - var(--thumb-size) - 2 * var(--track-inset));
  justify-items: start;
  width: var(--track-width);
  height: 24px;
  padding: var(--track-inset);
  border-radius: 999px;
  color: var(--preview-muted);
}
.choice input::before {
  content: '';
  width: var(--thumb-size);
  height: var(--thumb-size);
  border-radius: 50%;
  background: currentColor;
}
.choice input:checked::before { transform: translateX(var(--thumb-travel)); }
.choice input:disabled::before { opacity: .5; }

@media (prefers-reduced-motion: no-preference) {
  .choice input::before { transition: transform 140ms ease-out; }
}

@media (forced-colors: active) {
  .choice input { width: 20px; height: 20px; padding: 0; }
}
</style>
