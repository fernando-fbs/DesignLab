<script setup lang="ts">
import { ref } from 'vue'

const email = ref('')
const emailField = ref<HTMLInputElement>()
const error = ref('')
const confirmed = ref(false)

function validate() {
  const validity = emailField.value?.validity
  error.value = validity?.valueMissing
    ? 'Informe seu endereço de e-mail.'
    : validity?.typeMismatch ? 'Informe um endereço de e-mail válido.' : ''
  confirmed.value = !error.value
  if (error.value) emailField.value?.focus()
}

function clearFeedback() {
  error.value = ''
  confirmed.value = false
}
</script>

<template>
  <form class="text-field-sample" novalidate @submit.prevent="validate">
    <div class="field">
      <label for="sample-email">E-mail</label>
      <input id="sample-email" ref="emailField" v-model="email" type="email"
        required placeholder="voce@exemplo.com" autocomplete="off"
        :aria-invalid="Boolean(error)" aria-describedby="sample-email-help"
        @input="clearFeedback" />
      <small id="sample-email-help" aria-live="polite" :class="{ error: error }">
        {{ error || 'Digite um e-mail para testar a validação.' }}
      </small>
    </div>
    <div class="field">
      <label for="sample-workspace">Área de trabalho</label>
      <input id="sample-workspace" type="text" value="DesignLab" disabled />
    </div>
    <div class="field-actions">
      <button class="demo-button" type="submit">Validar</button>
      <span role="status">{{ confirmed ? 'E-mail válido.' : '' }}</span>
    </div>
  </form>
</template>

<style scoped>
.text-field-sample {
  display: grid;
  gap: 16px;
  width: min(100%, 330px);
}
.field {
  display: grid;
  gap: 6px;
}
.field label { font-size: 13px; font-weight: 650; }
.field input {
  width: 100%;
  min-height: 44px;
  padding: 8px var(--button-padding);
  border: 1px solid var(--preview-line);
  border-radius: var(--radius);
  background: color-mix(in srgb, var(--preview-surface) 72%, var(--preview-line));
  color: var(--preview-text);
}
.field input::placeholder, .field small, .field-actions span { color: var(--preview-muted); }
.field:focus-within label {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.field input:focus {
  outline: 2px solid transparent;
  outline-offset: 2px;
  border-color: transparent;
  background: var(--preview-surface);
  transform: translateY(-1px);
  box-shadow: var(--field-focus-shadow, 0 2px 6px rgb(22 19 41 / .16));
}

@media (forced-colors: active) {
  .field input:focus { outline-color: Highlight; }
}
.field input:disabled { background: var(--preview-line); color: var(--preview-muted); opacity: 1; }
.field .error, .field input[aria-invalid="true"] { color: var(--field-error, #a52546); }
.field input[aria-invalid="true"] { border-color: currentColor; }
:global(.canvas[data-theme="dark"]) {
  --field-error: #ffabc0;
  --field-focus-shadow: 0 2px 6px rgb(0 0 0 / .44);
}
.field-actions { display: flex; align-items: center; gap: 12px; font-size: 13px; }
</style>
