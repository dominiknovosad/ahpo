const two = (n: number) => String(n).padStart(2, '0');

/** Vlastný formát: 24-hodinový čas musí byť rovnaký bez ohľadu na nastavenie telefónu. */
export function formatDateTime(ms: number): string {
  const d = new Date(ms);
  return `${two(d.getDate())}.${two(d.getMonth() + 1)}. ${d.getFullYear()}  ${two(d.getHours())}:${two(d.getMinutes())}:${two(d.getSeconds())}`;
}
