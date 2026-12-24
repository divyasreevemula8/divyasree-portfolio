// Cursor tuning for the Cozy Snowy Storybook theme (Morning Snow & Winter Night Aurora).

export const sparks = {
  spacing: 13,
  life: [460, 880] as [number, number],
  size: [2.2, 4.8] as [number, number],
  speed: 0.85,
  drag: 0.32,
  gravity: 0.04,
  burst: 16,
  hoverBoost: 2,
  max: 240,
  colors: {
    // Morning snow: deep glacier blue, winter sky, frost silver, bright snow
    light: ["#1d4f8a", "#4a90c2", "#8bc4ea", "#ffffff"],
    // Winter night aurora: aurora mint, icy cyan, starlight blue, bright snow
    dark: ["#5eead4", "#7dd3fc", "#bae6fd", "#ffffff"],
  },
};

export const star = {
  size: 24,
  hoverSize: 38,
  offset: 14,
  follow: { stiffness: 300, damping: 26, mass: 0.6 },
  roll: 0.55,
};
