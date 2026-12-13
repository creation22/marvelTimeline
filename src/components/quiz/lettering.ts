/**
 * Two words, or the halves of Spider-Man, go on two lines. The longest one sets the size,
 * in % of the card's width.
 */
export function lettering(title: string) {
  const words = title.replace("-", "- ").split(" ");
  const longest = Math.max(...words.map((w) => w.length));
  return { words, size: Math.min(words.length > 1 ? 18.5 : 25, 130 / longest) };
}
