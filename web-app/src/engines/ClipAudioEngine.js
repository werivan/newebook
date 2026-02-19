import { AUDIO_MODE } from "./hierarchyResolver";

export class ClipAudioEngine {
  constructor() {
    this.items = new Map();
    this.visibility = new Map();
    this.playTimers = new Map();
    this.pauseTimers = new Map();
    this.autoPlayed = new Set();
  }

  register(sectionId, element, clipConfig) {
    if (!sectionId || !element) return;
    this.items.set(sectionId, {
      element,
      restartOnReenter: !!clipConfig?.restartOnReenter,
      maxPlaySeconds: Number(clipConfig?.maxPlaySeconds || 4),
    });
  }

  unregister(sectionId) {
    const item = this.items.get(sectionId);
    if (item) item.element.pause();
    const timer = this.playTimers.get(sectionId);
    if (timer) clearTimeout(timer);
    this.playTimers.delete(sectionId);
    const pauseTimer = this.pauseTimers.get(sectionId);
    if (pauseTimer) clearTimeout(pauseTimer);
    this.pauseTimers.delete(sectionId);
    this.items.delete(sectionId);
    this.visibility.delete(sectionId);
    this.autoPlayed.delete(sectionId);
  }

  setVolume(volume) {
    for (const { element } of this.items.values()) {
      element.volume = volume;
    }
  }

  updateVisibility(sectionId, isVisible, mode) {
    const item = this.items.get(sectionId);
    if (!item) return;

    const wasVisible = this.visibility.get(sectionId) || false;
    if (wasVisible === isVisible) return;
    this.visibility.set(sectionId, isVisible);

    if (mode === AUDIO_MODE.FORCE_SILENCE) {
      item.element.pause();
      const forceTimer = this.playTimers.get(sectionId);
      if (forceTimer) clearTimeout(forceTimer);
      this.playTimers.delete(sectionId);
      const forcePauseTimer = this.pauseTimers.get(sectionId);
      if (forcePauseTimer) clearTimeout(forcePauseTimer);
      this.pauseTimers.delete(sectionId);
      return;
    }

    if (isVisible && !this.autoPlayed.has(sectionId)) {
      const pendingPause = this.pauseTimers.get(sectionId);
      if (pendingPause) clearTimeout(pendingPause);
      this.pauseTimers.delete(sectionId);
      const result = item.element.play();
      if (result && typeof result.catch === "function") result.catch(() => {});
      this.autoPlayed.add(sectionId);
      const oldTimer = this.playTimers.get(sectionId);
      if (oldTimer) clearTimeout(oldTimer);
      const timer = setTimeout(() => {
        item.element.pause();
        item.element.currentTime = 0;
      }, Math.max(1, item.maxPlaySeconds) * 1000);
      this.playTimers.set(sectionId, timer);
      return;
    }

    if (isVisible && this.autoPlayed.has(sectionId)) {
      const pendingPause = this.pauseTimers.get(sectionId);
      if (pendingPause) clearTimeout(pendingPause);
      this.pauseTimers.delete(sectionId);
      return;
    }

    // Small debounce to avoid rapid pause/play jitter from viewport threshold oscillation.
    const oldPauseTimer = this.pauseTimers.get(sectionId);
    if (oldPauseTimer) clearTimeout(oldPauseTimer);
    const pauseTimer = setTimeout(() => {
      if (this.visibility.get(sectionId)) return;
      item.element.pause();
      const outTimer = this.playTimers.get(sectionId);
      if (outTimer) clearTimeout(outTimer);
      this.playTimers.delete(sectionId);
      if (item.restartOnReenter) item.element.currentTime = 0;
      this.pauseTimers.delete(sectionId);
    }, 220);
    this.pauseTimers.set(sectionId, pauseTimer);
  }

  replay(sectionId, mode) {
    const item = this.items.get(sectionId);
    if (!item || mode === AUDIO_MODE.FORCE_SILENCE) return false;
    item.element.currentTime = 0;
    const result = item.element.play();
    if (result && typeof result.catch === "function") result.catch(() => {});
    const oldTimer = this.playTimers.get(sectionId);
    if (oldTimer) clearTimeout(oldTimer);
    const timer = setTimeout(() => {
      item.element.pause();
      item.element.currentTime = 0;
    }, Math.max(1, item.maxPlaySeconds) * 1000);
    this.playTimers.set(sectionId, timer);
    return true;
  }

  applyMode(mode) {
    if (mode !== AUDIO_MODE.FORCE_SILENCE) return;
    for (const [sectionId, { element }] of this.items.entries()) {
      element.pause();
      const timer = this.playTimers.get(sectionId);
      if (timer) clearTimeout(timer);
      this.playTimers.delete(sectionId);
      const pauseTimer = this.pauseTimers.get(sectionId);
      if (pauseTimer) clearTimeout(pauseTimer);
      this.pauseTimers.delete(sectionId);
    }
  }
}
