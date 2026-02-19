export const AUDIO_MODE = {
  NORMAL: "NORMAL",
  PAGE_SILENCE: "PAGE_SILENCE",
  FORCE_SILENCE: "FORCE_SILENCE",
};

export function resolveNarrativeTrack(book, chapter, page) {
  const pageTrack = page?.media?.audio || null;
  const chapterTrack = chapter?.media?.audio || null;
  const bookTrack = book?.media?.audio || null;

  if (pageTrack?.url) return { level: "page", ...pageTrack };
  if (chapterTrack?.url) return { level: "chapter", ...chapterTrack };
  if (bookTrack?.url) return { level: "book", ...bookTrack };
  return null;
}

export function canPlayNarrative(mode) {
  return mode === AUDIO_MODE.NORMAL;
}

export function canPlayClips(mode) {
  return mode !== AUDIO_MODE.FORCE_SILENCE;
}
