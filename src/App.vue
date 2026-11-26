<script setup lang="ts">
import { ref } from 'vue'
import LabCanvas from './components/LabCanvas.vue'
import LabControls from './components/LabControls.vue'
import { initialSettings, samples, type Sample } from './lab/model'

const sample = ref<Sample>('blank')
const settings = ref({ ...initialSettings })
</script>

<template>
  <header class="topbar">
    <div class="brand">
      <span class="brand-icon" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <span>DesignLab</span>
    </div>
  </header>
  <main class="workspace">
    <div class="intro">
      <h1>Laboratório visual</h1>
      <p>Ajuste os tokens e veja como os componentes respondem.</p>
    </div>
    <div class="lab">
      <div class="preview">
        <nav class="component-picker" aria-label="Componente em teste">
          <button v-for="item in samples" :key="item.id" type="button"
            :aria-pressed="sample === item.id" @click="sample = item.id">{{ item.name }}</button>
        </nav>
        <LabCanvas :sample="sample" :settings="settings" @select="sample = $event" />
      </div>
      <LabControls v-model="settings" :sample="sample" @reset="settings = { ...initialSettings }" />
    </div>
  </main>
</template>
