<script setup lang="ts">
import { ref } from 'vue'

const volume = ref(40)
</script>

<template>
  <div class="slider-sample">
    <div class="slider-heading">
      <label for="sample-volume">Volume</label>
      <span aria-hidden="true">{{ volume }}%</span>
    </div>
    <input id="sample-volume" v-model.number="volume" type="range" min="0" max="100"
      :aria-valuetext="volume + '%'" :style="{ '--position': volume + '%' }" />
    <div class="slider-heading disabled">
      <label for="sample-limit">Limite de volume</label>
      <span aria-hidden="true">70%</span>
    </div>
    <input id="sample-limit" type="range" min="0" max="100" value="70"
      aria-valuetext="70%" style="--position: 70%" disabled />
  </div>
</template>

<style scoped>
.slider-sample { width: min(100%, 330px); }
.slider-heading { display: flex; justify-content: space-between; gap: 8px; font-size: 14px; font-weight: 650; }
.slider-heading.disabled { margin-top: 16px; color: var(--preview-muted); }
.slider-heading span { font-variant-numeric: tabular-nums; }
input {
  --track-on: var(--accent);
  --thumb: var(--preview-surface);
  appearance: none;
  display: block;
  width: 100%;
  height: 44px;
  margin: 0;
  background: linear-gradient(to right, var(--track-on) var(--position), var(--preview-line) var(--position))
    center / calc(100% - 20px) 6px no-repeat;
  cursor: pointer;
}
input::-webkit-slider-thumb {
  appearance: none;
  width: 20px;
  height: 20px;
  border: 0;
  border-radius: 50%;
  background: var(--thumb);
  box-shadow: var(--surface-shadow);
}
input::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border: 0;
  border-radius: 50%;
  background: var(--thumb);
  box-shadow: var(--surface-shadow);
}
input:focus-visible { outline-color: var(--preview-text); outline-offset: 0; border-radius: 8px; }
input:disabled { --track-on: var(--preview-muted); --thumb: var(--preview-line); --surface-shadow: none; cursor: default; }

@media (forced-colors: active) {
  input { appearance: auto; background: none; }
  input::-webkit-slider-thumb { appearance: auto; }
  input:focus-visible { outline-color: Highlight; }
}
</style>
