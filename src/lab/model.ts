import defaults from '../design/tokens.json'

export type Sample = 'blank' | 'button' | 'card' | 'dialog'
export type Theme = 'light' | 'dark'

export interface Settings {
  theme: Theme
  accent: string
  radius: number
  height: number
  padding: number
  elevation: number
  border: boolean
}

export const initialSettings: Settings = { ...defaults, theme: 'light' }
export const samples: { id: Sample; name: string }[] = [
  { id: 'blank', name: 'Em branco' },
  { id: 'button', name: 'Button' },
  { id: 'card', name: 'Card' },
  { id: 'dialog', name: 'Dialog' },
]

export const colors = ['#5549b8', '#2d67b5', '#187b68', '#b13d66', '#944e2f']
export const ranges = [
  { key: 'radius', label: 'Raio dos cantos', min: 0, max: 32 },
  { key: 'height', label: 'Altura do botão', min: 32, max: 64 },
  { key: 'padding', label: 'Padding horizontal', min: 8, max: 40 },
  { key: 'elevation', label: 'Intensidade da sombra', min: 0, max: 24 },
] as const

export function previewStyle(settings: Settings) {
  const channels = settings.accent.slice(1).match(/../g)!.map(value => {
    const channel = parseInt(value, 16) / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  const luminance = channels[0]! * 0.2126 + channels[1]! * 0.7152 + channels[2]! * 0.0722
  return {
    '--accent': settings.accent,
    '--on-accent': luminance > 0.179 ? '#000' : '#fff',
    '--radius': `${settings.radius}px`,
    '--button-height': `${settings.height}px`,
    '--button-padding': `${settings.padding}px`,
    '--surface-shadow': settings.elevation
      ? `0 8px 30px rgb(18 15 38 / ${settings.elevation / 100})`
      : 'none',
    '--surface-border': settings.border ? 'var(--preview-line)' : 'transparent',
  }
}
