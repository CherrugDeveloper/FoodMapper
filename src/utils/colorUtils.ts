export const hexToRgb = (hex: string): string => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r}, ${g}, ${b}`;
};

export const darken = (hex: string, amount: number): string => {
  const r = Math.max(0, parseInt(hex.slice(1, 3), 16) - Math.floor(amount * 255));
  const g = Math.max(0, parseInt(hex.slice(3, 5), 16) - Math.floor(amount * 255));
  const b = Math.max(0, parseInt(hex.slice(5, 7), 16) - Math.floor(amount * 255));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
};

export const lighten = (hex: string, amount: number): string => {
  const r = Math.min(255, parseInt(hex.slice(1, 3), 16) + Math.floor(amount * 255));
  const g = Math.min(255, parseInt(hex.slice(3, 5), 16) + Math.floor(amount * 255));
  const b = Math.min(255, parseInt(hex.slice(5, 7), 16) + Math.floor(amount * 255));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
};

export const thisIsDarkColor = (hex: string): boolean => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.5;
};

export const getHoverColor = (hex: string): string => {
  return thisIsDarkColor(hex) ? lighten(hex, 0.2) : darken(hex, 0.15);
};
