import { useEffect, useMemo, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleLeft,
  faAngleRight,
  faBookOpen,
  faForwardStep,
  faBackwardStep,
  faPlay,
  faPause,
  faVolumeLow,
  faFilm,
  faVolumeXmark,
  faVolumeHigh,
  faChevronDown,
  faSliders,
  faExpand,
  faCompress,
  faXmark,
  faRotateRight,
} from "@fortawesome/free-solid-svg-icons";
import { AUDIO_MODE } from "../engines/hierarchyResolver";
import { useMediaOrchestrator } from "../engines/useMediaOrchestrator";
import { loadProgress, saveProgress } from "../utils/readerProgress";

const CYCLE = [AUDIO_MODE.NORMAL, AUDIO_MODE.PAGE_SILENCE, AUDIO_MODE.FORCE_SILENCE];

function nextMode(mode) {
  const idx = CYCLE.indexOf(mode);
  return CYCLE[(idx + 1) % CYCLE.length];
}

function modeIcon(mode) {
  if (mode === AUDIO_MODE.PAGE_SILENCE) return faVolumeLow;
  if (mode === AUDIO_MODE.FORCE_SILENCE) return faVolumeXmark;
  return faVolumeHigh;
}

function formatTime(totalSeconds) {
  const s = Math.max(0, Math.floor(Number(totalSeconds || 0)));
  const mm = Math.floor(s / 60);
  const ss = `${s % 60}`.padStart(2, "0");
  return `${mm}:${ss}`;
}

export default function ReaderView({ ebookJson, ebookMeta, authApi, userId, onStatus, onExitReader }) {
  const book = ebookJson?.book;
  const chapters = book?.chapters || [];

  const [chapterIndex, setChapterIndex] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);
  const [audioMode, setAudioMode] = useState(AUDIO_MODE.NORMAL);
  const [volume, setVolume] = useState(0.2);
  const [initialSecond, setInitialSecond] = useState(0);
  const [progressReady, setProgressReady] = useState(false);
  const [pageFx, setPageFx] = useState("forward");
  const [pageFxTick, setPageFxTick] = useState(0);
  const [showBottomDock, setShowBottomDock] = useState(true);
  const [showControlMenu, setShowControlMenu] = useState(false);
  const [gotoPage, setGotoPage] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [clipState, setClipState] = useState({});

  const hideDockTimerRef = useRef(null);
  const sectionRootRef = useRef(null);
  const pageVideoRef = useRef(null);
  const sectionVideoRefs = useRef({});
  const clipRegisteredRef = useRef(new Set());
  const prevClipIdsRef = useRef([]);

  const chapter = chapters[chapterIndex] || null;
  const pages = chapter?.pages || [];
  const page = pages[pageIndex] || null;

  const flatPages = useMemo(() => {
    const items = [];
    chapters.forEach((ch, chIndex) => {
      (ch.pages || []).forEach((pg, pgIndex) => {
        items.push({
          chapterIndex: chIndex,
          pageIndex: pgIndex,
          chapterTitle: ch.title || ch.id,
          pageTitle: pg.title || pg.id,
        });
      });
    });
    return items;
  }, [chapters]);

  const currentFlatIndex = useMemo(() => {
    return flatPages.findIndex((item) => item.chapterIndex === chapterIndex && item.pageIndex === pageIndex);
  }, [flatPages, chapterIndex, pageIndex]);

  const totalPages = flatPages.length;
  const pageClipSections = useMemo(
    () => (page?.sections || []).filter((section) => section?.clip?.url),
    [page]
  );

  const setClipStatus = (sectionId, patch) => {
    setClipState((prev) => ({
      ...prev,
      [sectionId]: {
        ...(prev[sectionId] || {}),
        ...patch,
      },
    }));
  };

  const revealBottomDock = () => {
    setShowBottomDock(true);
    if (hideDockTimerRef.current) {
      clearTimeout(hideDockTimerRef.current);
    }
    hideDockTimerRef.current = setTimeout(() => {
      setShowBottomDock(false);
    }, 2200);
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // ignore unsupported fullscreen errors
    }
  };

  const persistProgress = async (payload) => {
    if (!book || !chapter || !page || !ebookMeta?.latest_version_id || !authApi) return;

    const fullPayload = {
      ebook_id: ebookMeta.id,
      ebook_version_id: ebookMeta.latest_version_id,
      chapter_id: payload.chapterId || chapter.id,
      page_id: payload.pageId || page.id,
      media_type: payload.mediaType || "none",
      track_id: payload.trackId || null,
      current_second: Number(payload.currentSecond || 0),
      audio_mode: payload.audioMode || audioMode,
      volume: typeof payload.volume === "number" ? payload.volume : volume,
    };

    saveProgress(userId, ebookMeta.id, fullPayload);

    try {
      await authApi.post("/me/progress", fullPayload);
    } catch {
      // keep local progress if backend sync fails
    }
  };

  const { narrativeState, controls, pageVideoAutoPlay } = useMediaOrchestrator({
    book,
    chapter,
    page,
    audioMode,
    volume,
    initialSecond,
    onStatus,
    onProgress: persistProgress,
  });

  useEffect(() => {
    const listener = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", listener);
    return () => document.removeEventListener("fullscreenchange", listener);
  }, []);

  useEffect(() => {
    if (!book || !ebookMeta || !authApi) return;

    let cancelled = false;

    async function bootstrapProgress() {
      const local = loadProgress(userId, ebookMeta.id);
      let remote = null;

      try {
        const response = await authApi.get(`/me/progress?ebookId=${ebookMeta.id}`);
        remote = response.data;
      } catch {
        remote = null;
      }

      const selected = remote || local;
      if (!selected || cancelled) {
        setProgressReady(true);
        revealBottomDock();
        return;
      }

      const chapterIdx = chapters.findIndex((item) => item.id === selected.chapter_id);
      const safeChapterIdx = chapterIdx >= 0 ? chapterIdx : 0;
      const targetPages = chapters[safeChapterIdx]?.pages || [];
      const idx = targetPages.findIndex((item) => item.id === selected.page_id);

      setChapterIndex(safeChapterIdx);
      setPageIndex(idx >= 0 ? idx : 0);
      setAudioMode(selected.audio_mode || AUDIO_MODE.NORMAL);
      setVolume(typeof selected.volume === "number" ? Math.min(selected.volume, 0.3) : 0.2);
      setInitialSecond(typeof selected.current_second === "number" ? selected.current_second : 0);
      setProgressReady(true);
      revealBottomDock();
    }

    bootstrapProgress();
    return () => {
      cancelled = true;
    };
  }, [book, ebookMeta, authApi, chapters, userId]);

  useEffect(() => {
    if (!progressReady || !book || !chapter || !page) return;
    persistProgress({
      reason: "page-change",
      chapterId: chapter.id,
      pageId: page.id,
      mediaType: narrativeState.trackId ? "audio" : "none",
      trackId: narrativeState.trackId,
      currentSecond: narrativeState.currentSecond,
      audioMode,
      volume,
    });
    revealBottomDock();
  }, [progressReady, chapter?.id, page?.id]);

  useEffect(() => {
    const handleBeforeUnload = () => {
      persistProgress({
        reason: "before-unload",
        chapterId: chapter?.id,
        pageId: page?.id,
        mediaType: narrativeState.trackId ? "audio" : "none",
        trackId: narrativeState.trackId,
        currentSecond: narrativeState.currentSecond,
        audioMode,
        volume,
      });
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [chapter?.id, page?.id, narrativeState.trackId, narrativeState.currentSecond, audioMode, volume]);

  useEffect(() => {
    if (!page || !sectionRootRef.current) return;

    const root = sectionRootRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const sectionId = entry.target.getAttribute("data-section-id");
          if (!sectionId) return;

          controls.setClipVisibility(sectionId, entry.isIntersecting);

          const sectionVideo = sectionVideoRefs.current[sectionId];
          if (sectionVideo) {
            if (entry.isIntersecting) {
              controls.activateVideo(sectionVideo);
              const p = sectionVideo.play();
              if (p && typeof p.catch === "function") p.catch(() => {});
            } else {
              sectionVideo.pause();
            }
          }
        });
      },
      { root, threshold: 0.6 }
    );

    const nodes = root.querySelectorAll(".reader-section");
    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, [page?.id, controls]);

  useEffect(() => {
    if (!pageVideoAutoPlay) return;

    if (pageVideoAutoPlay.type === "page" && pageVideoRef.current) {
      controls.activateVideo(pageVideoRef.current);
      const result = pageVideoRef.current.play();
      if (result && typeof result.catch === "function") result.catch(() => {});
      return;
    }

    if (pageVideoAutoPlay.type === "section") {
      const video = sectionVideoRefs.current[pageVideoAutoPlay.sectionId];
      if (video) {
        controls.activateVideo(video);
        const result = video.play();
        if (result && typeof result.catch === "function") result.catch(() => {});
      }
    }
  }, [pageVideoAutoPlay, controls, page?.id]);

  useEffect(() => {
    if (!progressReady) return;
    setPageFxTick((prev) => prev + 1);
  }, [chapterIndex, pageIndex, progressReady]);

  useEffect(() => {
    setClipState({});
  }, [chapter?.id, page?.id]);

  useEffect(() => {
    const prevIds = prevClipIdsRef.current;
    prevIds.forEach((clipId) => controls.unregisterClip(clipId));
    clipRegisteredRef.current.clear();
    prevClipIdsRef.current = pageClipSections.map((section) => section.id);
  }, [chapter?.id, page?.id]);

  useEffect(() => {
    const handleKeydown = (event) => {
      const tagName = (document.activeElement?.tagName || "").toLowerCase();
      if (tagName === "input" || tagName === "textarea") return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      }
      if (event.key.toLowerCase() === "f") {
        event.preventDefault();
        toggleFullscreen();
      }
    };

    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  });

  useEffect(() => {
    return () => {
      if (hideDockTimerRef.current) clearTimeout(hideDockTimerRef.current);
    };
  }, []);

  const canPrev = pageIndex > 0 || chapterIndex > 0;
  const canNext = pageIndex < pages.length - 1 || chapterIndex < chapters.length - 1;

  const goPrev = () => {
    revealBottomDock();
    setPageFx("backward");
    if (pageIndex > 0) {
      setPageIndex((prev) => prev - 1);
      return;
    }
    if (chapterIndex > 0) {
      const prevChapter = chapterIndex - 1;
      const prevPages = chapters[prevChapter]?.pages || [];
      setChapterIndex(prevChapter);
      setPageIndex(Math.max(prevPages.length - 1, 0));
    }
  };

  const goNext = () => {
    revealBottomDock();
    setPageFx("forward");
    if (pageIndex < pages.length - 1) {
      setPageIndex((prev) => prev + 1);
      return;
    }
    if (chapterIndex < chapters.length - 1) {
      setChapterIndex((prev) => prev + 1);
      setPageIndex(0);
    }
  };

  const jumpTo = (targetChapterIndex, targetPageIndex) => {
    const nextFlat = flatPages.findIndex(
      (p) => p.chapterIndex === targetChapterIndex && p.pageIndex === targetPageIndex
    );
    setPageFx(nextFlat >= currentFlatIndex ? "forward" : "backward");
    setChapterIndex(targetChapterIndex);
    setPageIndex(targetPageIndex);
  };

  const jumpToFlatPage = (pageNumber) => {
    const idx = Math.max(1, Math.min(totalPages, Number(pageNumber || 1))) - 1;
    const target = flatPages[idx];
    if (!target) return;
    jumpTo(target.chapterIndex, target.pageIndex);
  };

  const submitGoto = (event) => {
    event.preventDefault();
    jumpToFlatPage(gotoPage);
    setGotoPage("");
    revealBottomDock();
  };

  const renderContent = (item, index) => {
    if (item?.type === "bookTitle") {
      return <h1 className="reader-book-title" key={index}>{item.value}</h1>;
    }

    if (item?.type === "chapterTitle") {
      return <h2 className="reader-chapter-title" key={index}>{item.value}</h2>;
    }

    if (item?.type === "subtitle") {
      return <h3 className="reader-subtitle" key={index}>{item.value}</h3>;
    }

    if (item?.type === "paragraph" || item?.type === "text") {
      return <p className="reader-text" key={index}>{item.value}</p>;
    }

    if (item?.type === "image") {
      return <img key={index} src={item.value} className="reader-image" alt={`image-${index}`} />;
    }

    if (item?.type === "gif") {
      return (
        <video key={index} src={item.value} className="reader-image" autoPlay muted loop playsInline />
      );
    }

    return <pre key={index} className="reader-unknown">{JSON.stringify(item, null, 2)}</pre>;
  };

  if (!book || !chapter || !page) {
    return <p className="text-secondary mb-0">Selecciona un ebook para abrir el lector.</p>;
  }

  return (
    <div
      className="reader-shell"
      onMouseMove={revealBottomDock}
      onClick={revealBottomDock}
      onTouchStart={revealBottomDock}
    >
      <div className="reader-topbar">
        <div className="reader-topbar-left">
          <h4 className="mb-0"><FontAwesomeIcon icon={faBookOpen} className="me-2" />{book.title}</h4>
          <small className="text-secondary">{chapter.title || chapter.id} - {page.title || page.id}</small>
        </div>

        <div className="reader-topbar-right">
          {!showControlMenu ? (
            <div className="reader-topbar-audio-controls">
              <span className="fw-semibold"><FontAwesomeIcon icon={faVolumeLow} className="me-1" />Vol</span>
              <input
                className="reader-topbar-volume"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
              />
              <button className="btn btn-sm btn-outline-dark" onClick={controls.prevTrack} disabled={audioMode !== AUDIO_MODE.NORMAL}>
                <FontAwesomeIcon icon={faBackwardStep} />
              </button>
              <button
                className="btn btn-sm btn-dark"
                onClick={narrativeState.isPlaying ? controls.pauseNarrative : controls.playNarrative}
                disabled={audioMode !== AUDIO_MODE.NORMAL || !narrativeState.playlist.length}
              >
                <FontAwesomeIcon icon={narrativeState.isPlaying ? faPause : faPlay} />
              </button>
              <button className="btn btn-sm btn-outline-dark" onClick={controls.nextTrack} disabled={audioMode !== AUDIO_MODE.NORMAL}>
                <FontAwesomeIcon icon={faForwardStep} />
              </button>
            </div>
          ) : null}

          <span className="reader-page-pill">{currentFlatIndex + 1}/{totalPages}</span>
          <button className="icon-btn" onClick={() => setShowControlMenu((prev) => !prev)} title="Controles">
            <FontAwesomeIcon icon={faSliders} />
          </button>
          <button className="icon-btn" onClick={toggleFullscreen} title="Pantalla completa">
            <FontAwesomeIcon icon={isFullscreen ? faCompress : faExpand} />
          </button>
          <button className="icon-btn" onClick={onExitReader} title="Salir lector">
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>
      </div>

      <div className={`reader-control-menu ${showControlMenu ? "open" : ""}`}>
        <div className="d-flex flex-wrap justify-content-between gap-2 align-items-center">
          <div className="d-flex align-items-center gap-2">
            <span className="fw-semibold">Silencio</span>
            <button className="btn btn-sm btn-primary" onClick={() => setAudioMode((prev) => nextMode(prev))}>
              <FontAwesomeIcon icon={modeIcon(audioMode)} className="me-1" />
              {audioMode}
            </button>
          </div>

          <div className="d-flex align-items-center gap-2">
            <span className="fw-semibold"><FontAwesomeIcon icon={faVolumeLow} className="me-1" />Volumen</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
            />
          </div>

          <div className="d-flex gap-2">
            <button className="btn btn-sm btn-outline-dark" onClick={controls.prevTrack} disabled={audioMode !== AUDIO_MODE.NORMAL}>
              <FontAwesomeIcon icon={faBackwardStep} />
            </button>
            <button
              className="btn btn-sm btn-dark"
              onClick={narrativeState.isPlaying ? controls.pauseNarrative : controls.playNarrative}
              disabled={audioMode !== AUDIO_MODE.NORMAL || !narrativeState.playlist.length}
            >
              <FontAwesomeIcon icon={narrativeState.isPlaying ? faPause : faPlay} />
            </button>
            <button className="btn btn-sm btn-outline-dark" onClick={controls.nextTrack} disabled={audioMode !== AUDIO_MODE.NORMAL}>
              <FontAwesomeIcon icon={faForwardStep} />
            </button>
          </div>
        </div>

        <div className="reader-mini-player mt-3">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
            <div>
              <div className="fw-semibold">NarrativeAudioEngine</div>
              <small className="text-secondary">
                Playlist: {narrativeState.totalTracks || narrativeState.playlist.length} track(s) | {narrativeState.mode}
              </small>
              <div className="small text-dark mt-1">
                Tema: <strong>{narrativeState.trackName || "Sin tema"}</strong>
                {" | "}#{(narrativeState.trackIndex || 0) + 1}
              </div>
            </div>
          </div>
          <div className="mt-2 d-flex align-items-center gap-2">
            <input
              className="flex-grow-1"
              type="range"
              min="0"
              max={Math.max(1, narrativeState.duration || 0)}
              step="0.2"
              value={Math.min(narrativeState.currentSecond || 0, narrativeState.duration || 0)}
              onChange={(e) => controls.seekNarrative(Number(e.target.value))}
              disabled={!narrativeState.playlist.length}
            />
            <small className="text-secondary">
              {formatTime(narrativeState.currentSecond)} / {formatTime(narrativeState.duration)}
            </small>
          </div>
        </div>
      </div>

      <div className="reader-stage">
        <button className="side-arrow left" onClick={goPrev} disabled={!canPrev} aria-label="Pagina anterior">
          <FontAwesomeIcon icon={faAngleLeft} />
        </button>

        <div className="reader-device-frame">
          <div className={`reader-page page-flip ${pageFx}`} key={`pagefx-${pageFxTick}`}>
            <div className="reader-scroll" ref={sectionRootRef}>
              {pageClipSections.length ? (
                <div className="reader-clips-inline">
                  <div className="reader-clips-inline-actions">
                    {pageClipSections.map((section) => (
                      <div key={`clip-control-${section.id}`} className="reader-clip-chip">
                        <audio
                          className="clip-audio-hidden"
                          preload="none"
                          src={section.clip.url}
                          onPlay={() => setClipStatus(section.id, { isPlaying: true, canReplay: false })}
                          onPause={() => setClipStatus(section.id, { isPlaying: false, canReplay: true })}
                          onEnded={() => setClipStatus(section.id, { isPlaying: false, canReplay: true })}
                          ref={(el) => {
                            if (el && !clipRegisteredRef.current.has(section.id)) {
                              controls.registerClip(section.id, el, section.clip);
                              clipRegisteredRef.current.add(section.id);
                            }
                          }}
                        />
                        <button
                          type="button"
                          className="reader-clip-icon-btn"
                          onClick={() => {
                            const ok = controls.replayClip(section.id);
                            if (ok) setClipStatus(section.id, { isPlaying: true, canReplay: false });
                          }}
                          disabled={audioMode === AUDIO_MODE.FORCE_SILENCE || clipState[section.id]?.isPlaying}
                          title={section.title || section.id}
                        >
                          <FontAwesomeIcon icon={faRotateRight} />
                          <span className="reader-clip-chip-label ms-1">{section.title || "Clip"}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {(page.content || []).map(renderContent)}

              {page?.media?.video?.url ? (
                <div className="reader-video-wrap">
                  <h6><FontAwesomeIcon icon={faFilm} className="me-2" />Video de pagina</h6>
                  <video
                    ref={pageVideoRef}
                    controls
                    className="reader-video"
                    src={page.media.video.url}
                    onPlay={(e) => controls.activateVideo(e.currentTarget)}
                  />
                </div>
              ) : null}

              {(page.sections || []).map((section) => {
                const isClipOnlySection = section?.clip?.url && !section?.video?.url;
                if (isClipOnlySection) return null;

                return (
                <section className="reader-section" key={section.id} data-section-id={section.id}>
                  <h6>{section.title || section.id}</h6>

                  {section?.video?.url ? (
                    <div className="reader-video-wrap mt-2">
                      <small className="text-secondary d-block mb-1"><FontAwesomeIcon icon={faFilm} className="me-1" />Video de seccion (auto en viewport)</small>
                      <video
                        controls
                        muted
                        playsInline
                        preload="metadata"
                        className="reader-video"
                        src={section.video.url}
                        ref={(el) => {
                          sectionVideoRefs.current[section.id] = el;
                        }}
                        onPlay={(e) => controls.activateVideo(e.currentTarget)}
                      />
                    </div>
                  ) : null}
                </section>
                );
              })}
            </div>
          </div>
          <div className="reader-device-logo">newEbooks</div>
        </div>

        <button className="side-arrow right" onClick={goNext} disabled={!canNext} aria-label="Pagina siguiente">
          <FontAwesomeIcon icon={faAngleRight} />
        </button>
      </div>

      <div className={`reader-bottom-dock ${showBottomDock ? "show" : ""}`}>
        <button className="dock-arrow" onClick={goPrev} disabled={!canPrev}>
          <FontAwesomeIcon icon={faAngleLeft} />
        </button>
        <span className="dock-page-indicator">{currentFlatIndex + 1}/{totalPages}</span>
        <button className="dock-arrow" onClick={goNext} disabled={!canNext}>
          <FontAwesomeIcon icon={faAngleRight} />
        </button>

        <form className="dock-goto-form" onSubmit={submitGoto}>
          <label htmlFor="goto-page" className="small text-light mb-0">
            <FontAwesomeIcon icon={faChevronDown} className="me-1" />Ir a
          </label>
          <input
            id="goto-page"
            type="number"
            min="1"
            max={totalPages}
            value={gotoPage}
            onFocus={revealBottomDock}
            onChange={(e) => setGotoPage(e.target.value)}
            className="form-control form-control-sm dock-page-input"
            placeholder={`1-${totalPages}`}
          />
          <button className="btn btn-warning btn-sm" type="submit">Go</button>
        </form>
      </div>
    </div>
  );
}
