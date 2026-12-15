const emojiStart = /^(?:\p{Extended_Pictographic}|\p{Regional_Indicator}{2}|[0-9#*]\uFE0F?\u20E3)/u;
const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

function leadingEmoji(name: string | undefined): string | undefined {
  if (!name) {
    return undefined;
  }

  const emoji = segmenter.segment(name)[Symbol.iterator]().next().value?.segment;

  return emoji && emojiStart.test(emoji) ? emoji : undefined;
}

export function faviconPageTitle(name: string | undefined): string {
  const emoji = leadingEmoji(name);

  return (emoji ? name?.slice(emoji.length).trimStart() : name) || 'Dashboard';
}

export function emojiFavicon(name: string | undefined): string | undefined {
  const emoji = leadingEmoji(name);
  if (!emoji) {
    return undefined;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><text x="32" y="52" text-anchor="middle" font-size="52">${emoji}</text></svg>`;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
