export function progressKey(userId, bookId) {
  return `reader-progress-${userId || "anonymous"}-${bookId || "unknown"}`;
}

export function loadProgress(userId, bookId) {
  try {
    const raw = localStorage.getItem(progressKey(userId, bookId));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveProgress(userId, bookId, payload) {
  try {
    localStorage.setItem(progressKey(userId, bookId), JSON.stringify(payload));
  } catch {
    // ignore quota/storage errors on demo app
  }
}
