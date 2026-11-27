<script setup lang="ts">
import { ref, watch } from 'vue'
import CheckboxSample from './CheckboxSample.vue'
import RadioSample from './RadioSample.vue'
import SwitchSample from './SwitchSample.vue'
import SliderSample from './SliderSample.vue'
import TextFieldSample from './TextFieldSample.vue'
import { previewStyle, type Sample, type Settings } from '../lab/model'

const props = defineProps<{ sample: Sample; settings: Settings }>()
defineEmits<{ select: [sample: Sample] }>()
const dialog = ref<HTMLDialogElement>()
const message = ref('')
watch(() => props.sample, () => { message.value = '' })
</script>

<template>
  <section class="canvas" :data-theme="settings.theme" :style="previewStyle(settings, sample)" aria-label="Área de prévia">
    <div v-if="sample === 'blank'" class="empty">
      <div class="empty-icon" aria-hidden="true">+</div>
      <h2>Tela em branco</h2>
      <p>Selecione um componente para começar a testar.</p>
      <button class="empty-action" type="button" @click="$emit('select', 'button')">Testar Button <span aria-hidden="true">→</span></button>
    </div>
    <div v-else-if="sample === 'button'" class="button-sample">
      <div class="sample-actions">
        <button class="demo-button" type="button" @click="message = 'Ação principal acionada'">Principal</button>
        <button class="demo-button outlined" type="button" @click="message = 'Ação secundária acionada'">Secundário</button>
        <button class="demo-button" type="button" disabled>Desativado</button>
      </div>
      <p class="sample-status" role="status">{{ message }}</p>
    </div>
    <article v-else-if="sample === 'card'" class="demo-surface">
      <h2>Superfície em destaque</h2>
      <p>Ajuste o contorno e a sombra para testar a separação entre o cartão e o fundo.</p>
      <button class="demo-button" type="button" @click="message = 'Ação do cartão acionada'">Testar ação</button>
      <div v-if="message" class="card-status" role="status">{{ message }}</div>
    </article>
    <TextFieldSample v-else-if="sample === 'text-field'" />
    <CheckboxSample v-else-if="sample === 'checkbox'" />
    <RadioSample v-else-if="sample === 'radio'" />
    <SwitchSample v-else-if="sample === 'switch'" />
    <SliderSample v-else-if="sample === 'slider'" />
    <template v-else-if="sample === 'dialog'">
      <button class="demo-button" type="button" @click="dialog?.showModal()">Abrir diálogo</button>
      <dialog ref="dialog" class="demo-surface" aria-labelledby="preview-dialog-title">
        <h2 id="preview-dialog-title">Prévia de diálogo</h2>
        <p>Observe a separação entre a superfície em primeiro plano e o fundo.</p>
        <form method="dialog"><button class="demo-button" type="submit">Fechar</button></form>
      </dialog>
    </template>
  </section>
</template>
