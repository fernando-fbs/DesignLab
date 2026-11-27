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
  <fieldset class="selection-sample">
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

<style scoped src="./selection-sample.css"></style>
<style scoped>
.choices { padding-inline-start: 16px; }
.choice-all { font-weight: 650; }
.choice input { border-radius: min(7px, calc(var(--radius) / 2)); }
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
</style>
