import radioSwitch from '../design/presets/radio-switch.json'
import checkbox from '../design/presets/checkbox.json'
import textField from '../design/presets/text-field.json'
import dialog from '../design/presets/dialog.json'
import defaults from '../design/tokens.json'

export type Sample = 'blank' | 'button' | 'card' | 'dialog' | 'text-field' | 'checkbox' | 'radio' | 'switch' | 'slider'
export type Theme = 'light' | 'dark'

export interface Settings {
  theme: Theme
  accent: string
  radius: number
  height: number
  padding: number
  elevation: number
  shadowBlur: number
  border: boolean
}

export const initialSettings: Settings = { ...defaults, theme: 'light' }
const radioSwitchPreset: Settings = { ...radioSwitch, theme: 'dark' }

export const presets: Partial<Record<Sample, Settings>> = {
  dialog: { ...dialog, theme: 'dark' },
  'text-field': { ...textField, theme: 'light' },
  checkbox: { ...checkbox, theme: 'dark' },
  radio: radioSwitchPreset,
  switch: radioSwitchPreset,
}

export const samples: { id: Sample; name: string }[] = [
  { id: 'blank', name: 'Em branco' },
  { id: 'button', name: 'Button' },
  { id: 'card', name: 'Card' },
  { id: 'dialog', name: 'Dialog' },
  { id: 'text-field', name: 'Text field' },
  { id: 'checkbox', name: 'Checkbox' },
  { id: 'radio', name: 'Radio button' },
  { id: 'switch', name: 'Switch' },
  { id: 'slider', name: 'Slider' },
]

export const colors = ['#5549b8', '#2d67b5', '#187b68', '#b13d66', '#944e2f']
export const shapeRanges = [
  { key: 'radius', label: 'Raio dos cantos', min: 0, max: 32 },
  { key: 'height', label: 'Altura do botão', min: 32, max: 64 },
  { key: 'padding', label: 'Padding horizontal', min: 8, max: 40 },
] as const

export const shadowRanges = [
  { key: 'elevation', label: 'Intensidade da sombra', min: 0, max: 24, unit: '%' },
  { key: 'shadowBlur', label: 'Alcance da sombra', min: 0, max: 32, unit: ' px' },
] as const

export function previewStyle(settings: Settings, sample: Sample) {
  const channels = settings.accent.slice(1).match(/../g)!.map(value => {
    const channel = parseInt(value, 16) / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  const luminance = channels[0]! * 0.2126 + channels[1]! * 0.7152 + channels[2]! * 0.0722
  const floatingControl = sample === 'checkbox' || sample === 'radio' || sample === 'switch' || sample === 'slider'
  const shadowColor = floatingControl && settings.theme === 'dark' ? '255 255 255' : '18 15 38'
  return {
    '--accent': settings.accent,
    '--on-accent': luminance > 0.179 ? '#000' : '#fff',
    '--radius': `${settings.radius}px`,
    '--button-height': `${settings.height}px`,
    '--button-padding': `${settings.padding}px`,
    '--surface-shadow': settings.elevation
      ? `0 3px ${settings.shadowBlur}px rgb(${shadowColor} / ${settings.elevation / 100})`
      : 'none',
    '--surface-border': settings.border ? 'var(--preview-line)' : 'transparent',
  }
}

export function describeSettings(sample: Sample, settings: Settings) {
  const name = samples.find(item => item.id === sample)?.name
  return [
    'DesignLab — ' + name,
    'Tema: ' + (settings.theme === 'dark' ? 'Escuro' : 'Claro'),
    'Cor de destaque: ' + settings.accent,
    `Raio dos cantos: ${settings.radius} px`,
    `Altura do botão: ${settings.height} px`,
    `Padding horizontal: ${settings.padding} px`,
    `Intensidade da sombra: ${settings.elevation}%`,
    `Alcance da sombra: ${settings.shadowBlur} px`,
    'Contorno sutil: ' + (settings.border ? 'Sim' : 'Não'),
  ].join('\n')
}
