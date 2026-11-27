<script setup lang="ts">
import { ref } from 'vue'

const frequency = ref('weekly')
</script>

<template>
  <fieldset class="selection-sample">
    <legend>Frequência das notificações</legend>
    <label class="choice">
      <input v-model="frequency" type="radio" name="notification-frequency" value="daily" />
      Todo dia
    </label>
    <label class="choice">
      <input v-model="frequency" type="radio" name="notification-frequency" value="weekly" />
      Uma vez por semana
    </label>
    <label class="choice">
      <input v-model="frequency" type="radio" name="notification-frequency" value="off" />
      Nunca
    </label>
    <label class="choice">
      <input type="radio" name="notification-frequency" value="realtime" disabled />
      Em tempo real
    </label>
  </fieldset>
</template>

<style scoped src="./selection-sample.css"></style>
<style scoped>
.choice input { border-radius: 50%; }
.choice input:checked::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
}
</style>
