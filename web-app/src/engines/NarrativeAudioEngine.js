const CROSSFADE_DURATION_MS = 1400;
const CROSSFADE_TICK_MS = 50;

export class NarrativeAudioEngine {
  constructor(onProgress) {
    this.primaryAudio = new Audio();
    this.secondaryAudio = new Audio();
    this.primaryAudio.preload = "auto";
    this.secondaryAudio.preload = "auto";

    this.sourceKey = "";
    this.playlist = [];
    this.trackIndex = 0;
    this.mode = "ambient";
    this.onProgress = onProgress;
    this.volume = 0.8;
    this.activeAudio = this.primaryAudio;
    this.crossfadeTimer = null;
    this.isCrossfading = false;

    this.primaryAudio.volume = this.volume;
    this.secondaryAudio.volume = 0;

    this.bindAudioEvents(this.primaryAudio);
    this.bindAudioEvents(this.secondaryAudio);
  }

  bindAudioEvents(audio) {
    audio.addEventListener("timeupdate", () => this.emitProgress());
    audio.addEventListener("loadedmetadata", () => this.emitProgress());
    audio.addEventListener("play", () => this.emitProgress());
    audio.addEventListener("pause", () => this.emitProgress());
    audio.addEventListener("ended", () => this.handleEnded(audio));
  }

  inactiveAudio() {
    return this.activeAudio === this.primaryAudio ? this.secondaryAudio : this.primaryAudio;
  }

  handleEnded(audio) {
    if (audio !== this.activeAudio || this.isCrossfading) return;

    if (this.trackIndex < this.playlist.length - 1) {
      this.transitionToIndex(this.trackIndex + 1);
      return;
    }

    this.emitProgress();
  }

  resolveTrackName(track) {
    if (!track) return "Sin tema";
    if (track.title) return track.title;
    if (track.name) return track.name;
    if (track.trackId) return track.trackId;
    if (track.url) {
      const file = track.url.split("/").pop() || track.url;
      return decodeURIComponent(file.replace(/\.[a-z0-9]+$/i, ""));
    }
    return "Tema sin nombre";
  }

  emitProgress() {
    const track = this.currentTrack();
    if (!track) return;

    this.onProgress?.({
      trackId: track.trackId || null,
      trackName: this.resolveTrackName(track),
      currentSecond: this.activeAudio.currentTime || 0,
      duration: Number.isFinite(this.activeAudio.duration) ? this.activeAudio.duration : 0,
      isPlaying: !this.activeAudio.paused,
      trackIndex: this.trackIndex,
      totalTracks: this.playlist.length,
    });
  }

  currentTrack() {
    return this.playlist[this.trackIndex] || null;
  }

  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, Number(volume || 0)));
    if (!this.isCrossfading) {
      this.activeAudio.volume = this.volume;
      this.inactiveAudio().volume = 0;
    }
  }

  setSource(source) {
    const wasPlaying = !this.activeAudio.paused && !!this.activeAudio.src;
    const currentSrc = this.activeAudio.src || "";

    if (!source || !Array.isArray(source.playlist) || !source.playlist.length) {
      this.fadeOutToSilence();
      this.sourceKey = "";
      this.playlist = [];
      this.trackIndex = 0;
      this.mode = "ambient";
      return;
    }

    const nextKey = `${source.level}:${source.mode}:${source.playlist.map((item) => item.url).join("|")}`;
    if (nextKey === this.sourceKey) return;

    this.sourceKey = nextKey;
    this.playlist = source.playlist;
    this.trackIndex = 0;
    this.mode = source.mode || "ambient";

    const firstUrl = this.playlist[0].url;
    if (!wasPlaying) {
      this.stop(true);
      this.activeAudio.src = firstUrl;
      this.activeAudio.currentTime = 0;
      this.activeAudio.volume = this.volume;
      this.emitProgress();
      return;
    }

    if (currentSrc === firstUrl) {
      this.emitProgress();
      return;
    }

    this.transitionToUrl(firstUrl);
  }

  play() {
    const track = this.currentTrack();
    if (!track) return;
    if (!this.activeAudio.src) {
      this.activeAudio.src = track.url;
    }
    const result = this.activeAudio.play();
    if (result && typeof result.catch === "function") {
      result.catch(() => {});
    }
    this.emitProgress();
  }

  pause() {
    this.clearCrossfade();
    this.primaryAudio.pause();
    this.secondaryAudio.pause();
    this.emitProgress();
  }

  stop(resetTime) {
    this.clearCrossfade();
    this.primaryAudio.pause();
    this.secondaryAudio.pause();

    if (resetTime) {
      this.primaryAudio.currentTime = 0;
      this.secondaryAudio.currentTime = 0;
    }

    this.inactiveAudio().src = "";
    this.activeAudio.volume = this.volume;
    this.inactiveAudio().volume = 0;
    this.emitProgress();
  }

  seek(second) {
    this.activeAudio.currentTime = Math.max(0, Number(second || 0));
    this.emitProgress();
  }

  nextTrack() {
    if (this.trackIndex >= this.playlist.length - 1) return false;
    this.transitionToIndex(this.trackIndex + 1);
    return true;
  }

  previousTrack() {
    if (this.trackIndex <= 0) return false;
    this.transitionToIndex(this.trackIndex - 1);
    return true;
  }

  transitionToIndex(nextIndex) {
    if (nextIndex < 0 || nextIndex >= this.playlist.length) return;
    if (nextIndex === this.trackIndex) return;

    this.trackIndex = nextIndex;
    this.transitionToUrl(this.playlist[nextIndex].url);
  }

  transitionToUrl(nextUrl) {
    if (!nextUrl) return;

    const currentAudio = this.activeAudio;
    const targetAudio = this.inactiveAudio();
    const shouldCrossfade = !currentAudio.paused && !!currentAudio.src;

    this.clearCrossfade();

    targetAudio.pause();
    targetAudio.src = nextUrl;
    targetAudio.currentTime = 0;
    targetAudio.volume = shouldCrossfade ? 0 : this.volume;
    this.activeAudio = targetAudio;

    const targetPlay = targetAudio.play();
    if (targetPlay && typeof targetPlay.catch === "function") {
      targetPlay.catch(() => {});
    }

    if (!shouldCrossfade) {
      currentAudio.pause();
      currentAudio.src = "";
      this.inactiveAudio().volume = 0;
      this.emitProgress();
      return;
    }

    this.isCrossfading = true;
    const startedAt = Date.now();
    const startVolume = currentAudio.volume;

    this.crossfadeTimer = setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const ratio = Math.min(1, elapsed / CROSSFADE_DURATION_MS);
      currentAudio.volume = startVolume * (1 - ratio);
      targetAudio.volume = this.volume * ratio;

      if (ratio >= 1) {
        this.clearCrossfade();
        currentAudio.pause();
        currentAudio.src = "";
        currentAudio.currentTime = 0;
        currentAudio.volume = 0;
        targetAudio.volume = this.volume;
        this.emitProgress();
      }
    }, CROSSFADE_TICK_MS);

    this.emitProgress();
  }

  fadeOutToSilence() {
    const currentAudio = this.activeAudio;
    const wasPlaying = !currentAudio.paused && !!currentAudio.src;

    this.clearCrossfade();
    if (!wasPlaying) {
      this.stop(true);
      return;
    }

    this.isCrossfading = true;
    const startedAt = Date.now();
    const startVolume = currentAudio.volume;

    this.crossfadeTimer = setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const ratio = Math.min(1, elapsed / CROSSFADE_DURATION_MS);
      currentAudio.volume = startVolume * (1 - ratio);

      if (ratio >= 1) {
        this.clearCrossfade();
        currentAudio.pause();
        currentAudio.src = "";
        currentAudio.currentTime = 0;
        currentAudio.volume = this.volume;
        this.primaryAudio.pause();
        this.secondaryAudio.pause();
        this.primaryAudio.src = "";
        this.secondaryAudio.src = "";
        this.primaryAudio.currentTime = 0;
        this.secondaryAudio.currentTime = 0;
        this.activeAudio = this.primaryAudio;
        this.primaryAudio.volume = this.volume;
        this.secondaryAudio.volume = 0;
        this.emitProgress();
      }
    }, CROSSFADE_TICK_MS);
  }

  clearCrossfade() {
    if (this.crossfadeTimer) {
      clearInterval(this.crossfadeTimer);
      this.crossfadeTimer = null;
    }
    this.isCrossfading = false;
  }

  dispose() {
    this.clearCrossfade();
    this.primaryAudio.pause();
    this.secondaryAudio.pause();
    this.primaryAudio.src = "";
    this.secondaryAudio.src = "";
  }
}
