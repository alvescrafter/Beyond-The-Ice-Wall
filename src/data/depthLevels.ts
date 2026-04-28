// Depth level mapping for each globe
export const depthLevels = {
  earth: { level: 4, label: 'Earth', description: 'High Aether — Reality Stabilized', color: 'ice-blue' },
  atlas: { level: 3, label: 'Atlas', description: 'Moderate Aether — Slight Distortion', color: 'aether' },
  akupara: { level: 1, label: 'Akupara', description: 'Minimal Aether — Esoteric & Strange', color: 'ember' },
  wastes: { level: 0, label: 'The Wastes', description: 'No Aether — Eldritch & Unknowable', color: 'waste' },
  cosmology: { level: 4, label: 'Cosmology', description: 'Overview — All Levels', color: 'ice-blue' },
} as const;

export type Globe = keyof typeof depthLevels;

export function getDepthInfo(globe: Globe) {
  return depthLevels[globe] || depthLevels.cosmology;
}

// Globe-specific accent colors for styling
export const globeAccents = {
  earth: {
    border: 'frost-border',
    text: 'text-ice-blue-400',
    bg: 'bg-ice-blue-500/10',
    hover: 'hover:border-ice-blue-500/60',
    borderClass: 'border-ice-blue-500/30',
  },
  atlas: {
    border: 'aether-border',
    text: 'text-aether-400',
    bg: 'bg-aether-400/10',
    hover: 'hover:border-aether-400/60',
    borderClass: 'border-aether-400/30',
  },
  akupara: {
    border: 'aether-border',
    text: 'text-aether-300',
    bg: 'bg-aether-300/10',
    hover: 'hover:border-aether-300/60',
    borderClass: 'border-aether-300/30',
  },
  wastes: {
    border: 'ember-border',
    text: 'text-ember-400',
    bg: 'bg-ember-500/10',
    hover: 'hover:border-ember-500/60',
    borderClass: 'border-ember-500/30',
  },
  cosmology: {
    border: 'frost-border',
    text: 'text-ice-blue-400',
    bg: 'bg-ice-blue-500/10',
    hover: 'hover:border-ice-blue-500/60',
    borderClass: 'border-ice-blue-500/30',
  },
} as const;