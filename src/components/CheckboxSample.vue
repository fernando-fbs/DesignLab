<script setup lang="ts">
import { computed, ref } from 'vue'

const options = [
  { id: 'updates', label: 'Atualizações do produto' },
  { id: 'tips', label: 'Dicas de uso' },
]
const selected = ref([options[0]!.id])
const allSelected = computed(() => selected.value.length === options.length)
const partiallySelected = computed(() => selected.value.length > 0 && !allSelected.value)

function selectAll(event: Event) {
  const checkbox = event.currentTarget as HTMLInputElement
  selected.value = checkbox.checked ? options.map(option => option.id) : []
}
</script>

<template>
  <fieldset class="checkbox-sample">
    <legend>Notificações</legend>
    <label class="choice choice-all">
      <input type="checkbox" :checked="allSelected" :indeterminate.prop="partiallySelected" @change="selectAll" />
      Selecionar todas as notificações
    </label>
    <div class="choices">
      <label v-for="option in options" :key="option.id" class="choice">
        <input v-model="selected" type="checkbox" :value="option.id" />
        {{ option.label }}
      </label>
      <label class="choice">
        <input type="checkbox" disabled />
        Alertas por SMS
      </label>
    </div>
  </fieldset>
</template>

<style scoped>
.checkbox-sample { width: min(100%, 330px); padding: 0; border: 0; }
.checkbox-sample legend { margin-bottom: 8px; font-size: 16px; }
.choices { padding-inline-start: 16px; }
.choice {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  font-size: 14px;
  cursor: pointer;
}
.choice-all { font-weight: 650; }
.choice:has(:disabled) { color: var(--preview-muted); cursor: default; }
.choice input {
  appearance: none;
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  margin: 0;
  border: 0;
  border-radius: min(7px, calc(var(--radius) / 2));
  background: color-mix(in srgb, var(--preview-surface) 44%, var(--preview-text));
  box-shadow: var(--surface-shadow);
  cursor: inherit;
}
.choice input:is(:checked, :indeterminate) {
  background: var(--accent);
  color: var(--on-accent);
}
.choice input:checked::before {
  content: '';
  width: 8px;
  height: 4px;
  border: solid currentColor;
  border-width: 0 0 2px 2px;
  transform: translateY(-1px) rotate(-45deg);
}
.choice input:indeterminate::before {
  content: '';
  width: 10px;
  border-top: 2px solid currentColor;
}
.choice input:focus-visible { outline-color: var(--preview-text); outline-offset: 3px; }
.choice input:disabled { background: var(--preview-line); box-shadow: none; }

@media (forced-colors: active) {
  .choice input { appearance: auto; }
  .choice input:focus-visible { outline-color: Highlight; }
  .choice input::before { display: none; }
}
</style>
