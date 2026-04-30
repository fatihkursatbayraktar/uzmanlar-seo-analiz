export const chartTheme = {
  accent: '#ff6a00',
  accent2: '#ff8c3b',
  accentSoft: 'rgba(255, 106, 0, 0.20)',
  accentDim: 'rgba(255, 106, 0, 0.08)',
  bone: '#f5f5f7',
  bone300: '#d2d2d7',
  bone400: '#a1a1a6',
  bone500: '#86868b',
  bone600: '#6e6e73',
  ink: '#0a0a0a',
  ink900: '#141414',
  ink800: '#1c1c1e',
  grid: 'rgba(255, 255, 255, 0.06)',
  gridStrong: 'rgba(255, 255, 255, 0.10)',
  success: '#34c759',
  warn: '#ff9f0a',
  danger: '#ff3b30',
  info: '#0a84ff',
  purple: '#bf5af2',
  teal: '#5ac8fa',
  pink: '#ff375f',
};

export const chartFont = {
  fontFamily: '"SF Pro Display", -apple-system, sans-serif',
  fontSize: 11,
  fill: chartTheme.bone400,
};

export const chartTooltipStyle = {
  contentStyle: {
    background: '#141414',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 12,
    padding: '10px 14px',
    fontFamily: '"SF Pro Display", sans-serif',
    fontSize: 12,
    boxShadow: '0 20px 60px -20px rgba(0,0,0,0.7)',
  },
  itemStyle: { color: chartTheme.bone, padding: 0 },
  labelStyle: {
    color: chartTheme.accent,
    fontFamily: '"JetBrains Mono", monospace',
    fontSize: 10,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.1em',
    marginBottom: 4,
  },
  cursor: { stroke: 'rgba(255,106,0,0.3)', strokeWidth: 1, strokeDasharray: '3 3' },
};
