export const hexToRgb = (hex: string): string => {
  if (!hex || typeof hex !== 'string' || !hex.startsWith('#')) return '170, 59, 255'; // Default viola
  const cleanHex = hex.length === 4
    ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`
    : hex;
  
  const r = parseInt(cleanHex.slice(1, 3), 16) || 0;
  const g = parseInt(cleanHex.slice(3, 5), 16) || 0;
  const b = parseInt(cleanHex.slice(5, 7), 16) || 0;
  return `${r}, ${g}, ${b}`;
};

export const darken = (hex: string, amount: number): string => {
  if (!hex || typeof hex !== 'string' || !hex.startsWith('#')) return hex;
  const cleanHex = hex.length === 4
    ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`
    : hex;

  const r = Math.max(0, parseInt(cleanHex.slice(1, 3), 16) - Math.floor(amount * 255)) || 0;
  const g = Math.max(0, parseInt(cleanHex.slice(3, 5), 16) - Math.floor(amount * 255)) || 0;
  const b = Math.max(0, parseInt(cleanHex.slice(5, 7), 16) - Math.floor(amount * 255)) || 0;
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
};

export const lighten = (hex: string, amount: number): string => {
  if (!hex || typeof hex !== 'string' || !hex.startsWith('#')) return hex;
  const cleanHex = hex.length === 4
    ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`
    : hex;

  const r = Math.min(255, parseInt(cleanHex.slice(1, 3), 16) + Math.floor(amount * 255)) || 0;
  const g = Math.min(255, parseInt(cleanHex.slice(3, 5), 16) + Math.floor(amount * 255)) || 0;
  const b = Math.min(255, parseInt(cleanHex.slice(5, 7), 16) + Math.floor(amount * 255)) || 0;
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
};

export const thisIsDarkColor = (hex: string): boolean => {
  if (!hex || typeof hex !== 'string' || !hex.startsWith('#')) return true;
  const cleanHex = hex.length === 4
    ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`
    : hex;

  const r = parseInt(cleanHex.slice(1, 3), 16) || 0;
  const g = parseInt(cleanHex.slice(3, 5), 16) || 0;
  const b = parseInt(cleanHex.slice(5, 7), 16) || 0;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.5;
};

export const getHoverColor = (hex: string): string => {
  return thisIsDarkColor(hex) ? lighten(hex, 0.2) : darken(hex, 0.15);
};
