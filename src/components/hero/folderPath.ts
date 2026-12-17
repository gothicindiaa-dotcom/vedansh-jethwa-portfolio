export function folderPath(w: number, h: number, tabW: number, tabH: number): string {
  const r = Math.min(24, h * 0.12, w * 0.06);
  const th = Math.max(tabH, r * 1.5);
  const k = Math.min(th * 0.9, 26);
  const x1 = Math.max(r, tabW - 2 * k);
  return [
    `M0 ${r}`,
    `A${r} ${r} 0 0 1 ${r} 0`,
    `H${x1}`,
    `C${x1 + k} 0 ${x1 + k} ${th} ${x1 + 2 * k} ${th}`,
    `H${w - r}`,
    `A${r} ${r} 0 0 1 ${w} ${th + r}`,
    `V${h - r}`,
    `A${r} ${r} 0 0 1 ${w - r} ${h}`,
    `H${r}`,
    `A${r} ${r} 0 0 1 0 ${h - r}`,
    'Z',
  ].join(' ');
}
