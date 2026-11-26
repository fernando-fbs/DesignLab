<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { colors, describeSettings, presets, samples, shapeRanges, shadowRanges, type Sample, type Settings } from '../lab/model'

const props = defineProps<{ sample: Sample }>()

const settings = defineModel<Settings>({ required: true })
defineEmits<{ reset: [] }>()

const summary = computed(() => describeSettings(props.sample, settings.value))
const preset = computed(() => presets[props.sample])
const sampleName = computed(() => samples.find(item => item.id === props.sample)?.name)
const feedback = ref('')
const showSummary = ref(false)
const summaryField = ref<HTMLTextAreaElement>()
watch(summary, () => { feedback.value = '' })

async function copySettings() {
  try {
    await navigator.clipboard.writeText(summary.value)
    showSummary.value = false
    feedback.value = 'Ajuste copiado.'
  } catch {
    showSummary.value = true
    feedback.value = 'Use o comando de copiar no texto selecionado.'
    await nextTick()
    summaryField.value?.focus()
    summaryField.value?.select()
  }
}

function update<K extends keyof Settings>(key: K, value: Settings[K]) {
  settings.value = { ...settings.value, [key]: value }
}
</script>

<template>
  <aside class="inspector" aria-label="Ajustes do preview">
    <div class="inspector-heading">
      <div>
        <h2>Ajustes</h2>
        <p>Experimente combinações ao vivo.</p>
      </div>
      <button class="reset" type="button" @click="$emit('reset')">Restaurar</button>
    </div>
    <fieldset>
      <legend>Aparência</legend>
      <div class="theme-options" aria-label="Tema">
        <button type="button" :aria-pressed="settings.theme === 'light'" @click="update('theme', 'light')">☼ Claro</button>
        <button type="button" :aria-pressed="settings.theme === 'dark'" @click="update('theme', 'dark')">☾ Escuro</button>
      </div>
      <span class="field-label">Cor de destaque</span>
      <div class="swatches">
        <button v-for="color in colors" :key="color" type="button"
          :style="{ '--swatch': color }" :aria-label="'Usar cor ' + color"
          :aria-pressed="settings.accent === color" @click="update('accent', color)" />
        <input type="color" aria-label="Cor personalizada" :value="settings.accent"
          @input="update('accent', ($event.target as HTMLInputElement).value)" />
      </div>
    </fieldset>
    <fieldset>
      <legend>Forma e tamanho</legend>
      <label v-for="range in shapeRanges" :key="range.key" class="range">
        <span>{{ range.label }} <output>{{ settings[range.key] }} px</output></span>
        <input type="range" :aria-label="range.label" :min="range.min" :max="range.max" :value="settings[range.key]"
          @input="update(range.key, ($event.target as HTMLInputElement).valueAsNumber)" />
      </label>
    </fieldset>
    <fieldset>
      <legend>Superfície</legend>
      <label v-for="range in shadowRanges" :key="range.key" class="range">
        <span>{{ range.label }} <output>{{ settings[range.key] }}{{ range.unit }}</output></span>
        <input type="range" :aria-label="range.label" :min="range.min" :max="range.max" :value="settings[range.key]"
          @input="update(range.key, ($event.target as HTMLInputElement).valueAsNumber)" />
      </label>
      <label class="border-control">Contorno sutil
        <input type="checkbox" :checked="settings.border"
          @change="update('border', ($event.target as HTMLInputElement).checked)" />
      </label>
    </fieldset>
    <div class="share-settings">
      <button v-if="preset" type="button" @click="settings = { ...preset }">Aplicar preset do {{ sampleName }}</button>
      <button type="button" @click="copySettings">Copiar ajuste</button>
      <p role="status">{{ feedback }}</p>
      <textarea v-if="showSummary" ref="summaryField" readonly rows="5"
        aria-label="Ajuste em texto" :value="summary" />
    </div>
  </aside>
</template>
