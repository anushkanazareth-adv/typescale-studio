export const ratios = [
  { name: 'Minor Second', value: 1.067 },
  { name: 'Major Second', value: 1.125 },
  { name: 'Minor Third', value: 1.2 },
  { name: 'Major Third', value: 1.25 },
  { name: 'Perfect Fourth', value: 1.333 },
  { name: 'Golden Ratio', value: 1.618 },
]

export const pairings = [
  { name: 'Inter + Inter', description: 'Clean UI', heading: 'Inter', body: 'Inter' },
  { name: 'Plus Jakarta Sans + Inter', description: 'Modern SaaS', heading: 'Plus Jakarta Sans', body: 'Inter' },
  { name: 'Playfair Display + Source Sans 3', description: 'Editorial', heading: 'Playfair Display', body: 'Source Sans 3' },
  { name: 'Space Grotesk + DM Sans', description: 'Tech / Brutalist', heading: 'Space Grotesk', body: 'DM Sans' },
]

const definitions = [
  { name: 'Display', key: 'display', power: 5, lineHeight: 1.1 },
  { name: 'Heading 1', key: 'h1', power: 4, lineHeight: 1.15 },
  { name: 'Heading 2', key: 'h2', power: 3, lineHeight: 1.2 },
  { name: 'Heading 3', key: 'h3', power: 2, lineHeight: 1.25 },
  { name: 'Heading 4', key: 'h4', power: 1, lineHeight: 1.3 },
  { name: 'Body Large', key: 'body-lg', power: 0.5, lineHeight: 1.5 },
  { name: 'Body Base', key: 'body', power: 0, lineHeight: 1.5 },
  { name: 'Caption', key: 'caption', power: -1, lineHeight: 1.5 },
]

export type ScaleStep = ReturnType<typeof makeScale>[number]
export const round = (value: number) => Math.round(value * 100) / 100

export function makeScale(base: number, ratio: number) {
  return definitions.map((step) => {
    const px = round(base * ratio ** step.power)
    const rem = round(px / 16)
    // Heading sizes grow from 80% at 320px to their generated value at 1440px.
    const min = step.power > 0 ? round(px * 0.8) : px
    const slope = (px - min) / 1120 * 100
    const intercept = min - slope * 3.2
    const fluid = min === px ? `${round(px / 16)}rem` : `clamp(${round(min / 16)}rem, ${round(intercept / 16)}rem + ${round(slope)}vw, ${rem}rem)`
    return { ...step, px, rem, fluid }
  })
}

export function makeTokens(steps: ScaleStep[], base: number, heading: string, body: string) {
  const spacing = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4].map((multiplier, index) => ({ key: index + 1, value: round(base * multiplier / 16) }))
  const css = `:root {\n  /* Font families */\n  --font-heading: '${heading}', sans-serif;\n  --font-body: '${body}', sans-serif;\n\n  /* Fluid type scale · 320px–1440px */\n${steps.map((step) => `  --text-${step.key}: ${step.fluid};\n  --leading-${step.key}: ${step.lineHeight};`).join('\n')}\n\n  /* Spacing scale */\n${spacing.map((space) => `  --space-${space.key}: ${space.value}rem;`).join('\n')}\n}`
  const tailwind = `// tailwind.config.js\nmodule.exports = {\n  theme: {\n    extend: {\n      fontFamily: {\n        heading: ['${heading}', 'sans-serif'],\n        body: ['${body}', 'sans-serif'],\n      },\n      fontSize: {\n${steps.map((step) => `        '${step.key}': ['${step.fluid}', { lineHeight: '${step.lineHeight}' }],`).join('\n')}\n      },\n      spacing: {\n${spacing.map((space) => `        '${space.key}': '${space.value}rem',`).join('\n')}\n      },\n    },\n  },\n}`
  return { css, tailwind }
}
