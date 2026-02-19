import { useEffect, useMemo, useRef, useState } from "react";
import { ClipAudioEngine } from "./ClipAudioEngine";
import { NarrativeAudioEngine } from "./NarrativeAudioEngine";
import { VideoEngine } from "./VideoEngine";
import { AUDIO_MODE, findAutoPlayVideo, resolveNarrativeCandidate } from "./hierarchyResolver";

export function useMediaOrchestrator({
  book,
  chapter,
  page,
  audioMode,
  volume,
  initialSecond,
  onStatus,
  onProgress,
}) {
  const narrativeRef = useRef(null);
  const clipRef = useRef(null);
  const videoRef = useRef(null);
  const [narrativeState, setNarrativeState] = useState({
    isPlaying: false,
    currentSecond: initialSecond || 0,
    trackId: null,
    trackName: "Sin tema",
    duration: 0,
    trackIndex: 0,
    totalTracks: 0,
    playlist: [],
    mode: "ambient",
  });

  const pageVideoAutoPlay = useMemo(() => findAutoPlayVideo(page), [page]);

  useEffect(() => {
    narrativeRef.current = new NarrativeAudioEngine((progress) => {
      setNarrativeState((prev) => ({
        ...prev,
        isPlaying: progress.isPlaying,
        currentSecond: progress.currentSecond,
        trackId: progress.trackId,
        trackName: progress.trackName || "Sin tema",
        duration: progress.duration || 0,
        trackIndex: progress.trackIndex || 0,
        totalTracks: progress.totalTracks || prev.totalTracks || 0,
      }));
    });

    clipRef.current = new ClipAudioEngine();
    videoRef.current = new VideoEngine(() => {
      narrativeRef.current?.pause();
      setNarrativeState((prev) => ({ ...prev, isPlaying: false }));
      onStatus?.("Video activo: narrativa pausada");
    });

    return () => {
      narrativeRef.current?.dispose();
      narrativeRef.current = null;
      clipRef.current = null;
      videoRef.current = null;
    };
  }, [onStatus]);

  useEffect(() => {
    narrativeRef.current?.setVolume(volume);
    clipRef.current?.setVolume(volume);
  }, [volume]);

  useEffect(() => {
    clipRef.current?.applyMode(audioMode);
  }, [audioMode]);

  useEffect(() => {
    if (!book || !chapter || !page || !narrativeRef.current) return;

    const candidate = resolveNarrativeCandidate({
      book,
      chapter,
      page,
      audioMode,
      hasAutoPlayVideo: !!pageVideoAutoPlay,
    });

    narrativeRef.current.setSource(candidate);
    if (candidate) {
      setNarrativeState((prev) => ({
        ...prev,
        playlist: candidate.playlist,
        mode: candidate.mode,
        totalTracks: candidate.playlist.length,
      }));
    } else {
      setNarrativeState((prev) => ({
        ...prev,
        playlist: [],
        mode: "ambient",
        isPlaying: false,
        trackId: null,
        trackName: "Sin tema",
        duration: 0,
        trackIndex: 0,
        totalTracks: 0,
        currentSecond: 0,
      }));
    }

    if (pageVideoAutoPlay) {
      onStatus?.("Pagina con video autoplay: narrativa bloqueada");
      return;
    }

    if (candidate && audioMode === AUDIO_MODE.NORMAL) {
      narrativeRef.current.play();
      setNarrativeState((prev) => ({ ...prev, isPlaying: true }));
    }
  }, [book, chapter, page, audioMode, pageVideoAutoPlay, onStatus]);

  useEffect(() => {
    if (!narrativeRef.current) return;

    if (audioMode !== AUDIO_MODE.NORMAL) {
      narrativeRef.current.pause();
      setNarrativeState((prev) => ({ ...prev, isPlaying: false }));
    }
  }, [audioMode]);

  useEffect(() => {
    if (!onProgress || !book || !chapter || !page) return;

    const timer = setInterval(() => {
      onProgress({
        reason: "interval",
        chapterId: chapter.id,
        pageId: page.id,
        mediaType: narrativeState.trackId ? "audio" : "none",
        trackId: narrativeState.trackId,
        currentSecond: narrativeState.currentSecond || 0,
        audioMode,
        volume,
      });
    }, 5000);

    return () => clearInterval(timer);
  }, [onProgress, book, chapter, page, narrativeState.trackId, narrativeState.currentSecond, audioMode, volume]);

  const controls = {
    playNarrative() {
      if (!narrativeRef.current || audioMode !== AUDIO_MODE.NORMAL) return;
      narrativeRef.current.play();
      setNarrativeState((prev) => ({ ...prev, isPlaying: true }));
    },
    pauseNarrative() {
      if (!narrativeRef.current) return;
      narrativeRef.current.pause();
      setNarrativeState((prev) => ({ ...prev, isPlaying: false }));
      onProgress?.({
        reason: "pause",
        chapterId: chapter?.id,
        pageId: page?.id,
        mediaType: narrativeState.trackId ? "audio" : "none",
        trackId: narrativeState.trackId,
        currentSecond: narrativeState.currentSecond || 0,
        audioMode,
        volume,
      });
    },
    seekNarrative(second) {
      if (!narrativeRef.current) return;
      narrativeRef.current.seek(second);
      setNarrativeState((prev) => ({ ...prev, currentSecond: second }));
    },
    nextTrack() {
      if (!narrativeRef.current) return;
      const moved = narrativeRef.current.nextTrack();
      if (!moved) return;
      const current = narrativeRef.current.currentTrack();
      setNarrativeState((prev) => ({
        ...prev,
        trackId: current?.trackId || null,
        trackName: current?.title || current?.name || current?.trackId || "Sin tema",
        currentSecond: 0,
        isPlaying: true,
        trackIndex: narrativeRef.current?.trackIndex || 0,
        totalTracks: narrativeRef.current?.playlist?.length || prev.totalTracks,
      }));
      onProgress?.({
        reason: "track-change",
        chapterId: chapter?.id,
        pageId: page?.id,
        mediaType: "audio",
        trackId: current?.trackId || null,
        currentSecond: 0,
        audioMode,
        volume,
      });
    },
    prevTrack() {
      if (!narrativeRef.current) return;
      const moved = narrativeRef.current.previousTrack();
      if (!moved) return;
      const current = narrativeRef.current.currentTrack();
      setNarrativeState((prev) => ({
        ...prev,
        trackId: current?.trackId || null,
        trackName: current?.title || current?.name || current?.trackId || "Sin tema",
        currentSecond: 0,
        isPlaying: true,
        trackIndex: narrativeRef.current?.trackIndex || 0,
        totalTracks: narrativeRef.current?.playlist?.length || prev.totalTracks,
      }));
      onProgress?.({
        reason: "track-change",
        chapterId: chapter?.id,
        pageId: page?.id,
        mediaType: "audio",
        trackId: current?.trackId || null,
        currentSecond: 0,
        audioMode,
        volume,
      });
    },
    registerClip(sectionId, audioEl, clipConfig) {
      clipRef.current?.register(sectionId, audioEl, clipConfig);
      clipRef.current?.setVolume(volume);
    },
    unregisterClip(sectionId) {
      clipRef.current?.unregister(sectionId);
    },
    setClipVisibility(sectionId, isVisible) {
      clipRef.current?.updateVisibility(sectionId, isVisible, audioMode);
    },
    replayClip(sectionId) {
      return clipRef.current?.replay(sectionId, audioMode);
    },
    activateVideo(videoEl) {
      videoRef.current?.activate(videoEl);
    },
  };

  return {
    narrativeState,
    controls,
    pageVideoAutoPlay,
  };
}
