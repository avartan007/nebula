export type FontMode = 'default' | 'all' | 'minimal';

export function setFontMode(mode: FontMode) {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-font', mode);
}

export function getFontMode(): FontMode {
  const v = document.documentElement.getAttribute('data-font') as FontMode | null;
  return v ?? 'default';
}
