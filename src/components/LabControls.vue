<script setup lang="ts">
import { colors, ranges, type Settings } from '../lab/model'

const settings = defineModel<Settings>({ required: true })
defineEmits<{ reset: [] }>()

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
      <label v-for="range in ranges.slice(0, 3)" :key="range.key" class="range">
        <span>{{ range.label }} <output>{{ settings[range.key] }} px</output></span>
        <input type="range" :min="range.min" :max="range.max" :value="settings[range.key]"
          @input="update(range.key, ($event.target as HTMLInputElement).valueAsNumber)" />
      </label>
    </fieldset>
    <fieldset>
      <legend>Superfície</legend>
      <label class="range">
        <span>{{ ranges[3].label }} <output>{{ settings.elevation }}%</output></span>
        <input type="range" :min="ranges[3].min" :max="ranges[3].max" :value="settings.elevation"
          @input="update('elevation', ($event.target as HTMLInputElement).valueAsNumber)" />
      </label>
      <label class="border-control">Contorno sutil
        <input type="checkbox" :checked="settings.border"
          @change="update('border', ($event.target as HTMLInputElement).checked)" />
      </label>
    </fieldset>
  </aside>
</template>
