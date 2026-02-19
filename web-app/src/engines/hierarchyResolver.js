export const AUDIO_MODE = {
  NORMAL: "NORMAL",
  PAGE_SILENCE: "PAGE_SILENCE",
  FORCE_SILENCE: "FORCE_SILENCE",
};

function toPlaylist(audioDef) {
  if (!audioDef || audioDef === false) return [];
  if (Array.isArray(audioDef.playlist)) {
    return audioDef.playlist.filter((item) => item?.url);
  }
  if (audioDef.url) {
    return [{ trackId: audioDef.trackId || "single-track", url: audioDef.url }];
  }
  return [];
}

function normalize(level, audioDef) {
  if (audioDef === false) {
    return { blocked: true, level, mode: "pageBound", playlist: [] };
  }

  const playlist = toPlaylist(audioDef);
  if (!playlist.length) return null;

  return {
    blocked: false,
    level,
    mode: audioDef.mode || "ambient",
    playlist,
  };
}

export function findAutoPlayVideo(page) {
  const pageVideo = page?.media?.video;
  if (pageVideo?.url && pageVideo?.autoPlay) {
    return { type: "page", video: pageVideo };
  }

  const sections = page?.sections || [];
  for (const section of sections) {
    const sectionVideo = section?.video;
    if (sectionVideo?.url && sectionVideo?.autoPlay) {
      return { type: "section", sectionId: section.id, video: sectionVideo };
    }
  }

  return null;
}

export function resolveNarrativeCandidate({ book, chapter, page, audioMode, hasAutoPlayVideo }) {
  if (!book || !chapter || !page) return null;
  if (audioMode === AUDIO_MODE.FORCE_SILENCE) return null;
  if (audioMode === AUDIO_MODE.PAGE_SILENCE) return null;
  if (hasAutoPlayVideo) return null;

  const pageAudio = normalize("page", page?.media?.audio);
  if (pageAudio?.blocked) return null;
  if (pageAudio) return pageAudio;

  const chapterAudio = normalize("chapter", chapter?.media?.audio);
  if (chapterAudio) return chapterAudio;

  const bookAudio = normalize("book", book?.media?.audio);
  if (bookAudio) return bookAudio;

  return null;
}
