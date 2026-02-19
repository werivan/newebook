export class VideoEngine {
  constructor(onActivate) {
    this.activeVideo = null;
    this.onActivate = onActivate;
  }

  activate(videoElement) {
    if (!videoElement) return;
    if (this.activeVideo && this.activeVideo !== videoElement) {
      this.activeVideo.pause();
    }
    this.activeVideo = videoElement;
    this.onActivate?.(videoElement);
  }

  clear() {
    this.activeVideo = null;
  }
}
