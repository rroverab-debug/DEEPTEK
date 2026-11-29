// Wraps the last word of a heading in <span class="hl"> so it shows in the
// logo orange. Trailing punctuation stays in the main colour.
// Returns escaped HTML for use with set:html.
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function hl(text: string): string {
  const safe = esc(text.trim());
  const m = safe.match(/^(.*\s)?([^\s]+?)([.!?؟،,:]*)$/s);
  if (!m) return safe;
  const [, before = '', word, punct] = m;
  return `${before}<span class="hl">${word}</span>${punct}`;
}
