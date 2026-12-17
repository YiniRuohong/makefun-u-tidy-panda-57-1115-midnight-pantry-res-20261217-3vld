export function tag(name: string): string {
  return "[" + name + "]";
}

export function count(n: number, unit = "chars"): string {
  const label = n === 1 ? unit.replace(/s$/, "") : unit;
  return n + " " + label;
}

export function indent(text: string, pad = "  "): string {
  return pad + text;
}