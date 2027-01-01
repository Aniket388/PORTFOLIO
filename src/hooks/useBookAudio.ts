import { useCallback, useEffect, useRef, useState } from 'react';
import { BACKGROUND_AUDIO_URL } from '../data/passport';

const TARGET_VOLUME = 0.14;
const FADE_IN_MS = 1000;
const FADE_OUT_MS = 1700;
const FADE_STEP_MS = 45;

export function useBookAudio(page: number, lastPage: number) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const hasStartedRef = useRef(false);
  const prevPageRef = useRef(page);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const clearFade = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const fadeTo = useCallback(
    (target: number, durationMs: number, onComplete?: () => void) => {
      const audio = audioRef.current;
      if (!audio) return;
      clearFade();
      const start = audio.volume;
      const steps = Math.max(1, Math.round(durationMs / FADE_STEP_MS));
      let currentStep = 0;

      fadeTimerRef.current = window.setInterval(() => {
        currentStep += 1;
        const progress = Math.min(1, currentStep / steps);
        const nextVol = start + (target - start) * progress;
        audio.volume = Math.max(0, Math.min(1, nextVol));
        if (progress >= 1) {
          clearFade();
          onComplete?.();
        }
      }, FADE_STEP_MS);
    },
    [clearFade]
  );

  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || isMuted) return;
    hasStartedRef.current = true;
    if (audio.paused) {
      audio.volume = 0;
      const promise = audio.play();
      if (promise !== undefined) {
        promise
          .then(() => {
            setIsPlaying(true);
            fadeTo(TARGET_VOLUME, FADE_IN_MS);
          })
          .catch(() => {
            // Autoplay blocked until direct user interaction
            setIsPlaying(false);
          });
      } else {
        setIsPlaying(true);
        fadeTo(TARGET_VOLUME, FADE_IN_MS);
      }
    } else {
      fadeTo(TARGET_VOLUME, FADE_IN_MS);
    }
  }, [fadeTo, isMuted]);

  const stopMusicWithFade = useCallback(
    (resetPosition = false) => {
      const audio = audioRef.current;
      if (!audio || audio.paused) {
        setIsPlaying(false);
        return;
      }
      fadeTo(0, FADE_OUT_MS, () => {
        audio.pause();
        if (resetPosition) {
          audio.currentTime = 0;
        }
        setIsPlaying(false);
      });
    },
    [fadeTo]
  );

  // Trigger audio transitions when page changes
  useEffect(() => {
    const prev = prevPageRef.current;
    prevPageRef.current = page;

    if (prev === page) return;

    // Book ended (last spread): fade out & stop smoothly
    if (page === lastPage) {
      stopMusicWithFade(true);
      return;
    }

    // Returned to closed cover: fade out smoothly
    if (page === 0) {
      stopMusicWithFade(false);
      return;
    }

    // Turned past cover or stepped back inside from the end
    if ((prev === 0 && page > 0) || (prev === lastPage && page < lastPage)) {
      startMusic();
    }
  }, [page, lastPage, startMusic, stopMusicWithFade]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      const audio = audioRef.current;
      if (audio) {
        if (next) {
          clearFade();
          audio.volume = 0;
          audio.pause();
          setIsPlaying(false);
        } else if (page > 0 && page < lastPage) {
          audio.volume = 0;
          audio
            .play()
            .then(() => {
              setIsPlaying(true);
              fadeTo(TARGET_VOLUME, 600);
            })
            .catch(() => {
              setIsPlaying(false);
            });
        }
      }
      return next;
    });
  }, [clearFade, fadeTo, lastPage, page]);

  // Call directly from the user's first page-turn gesture so browsers reliably allow audio
  const notifyUserTurn = useCallback(
    (nextPage: number) => {
      if (isMuted) return;
      if (nextPage === lastPage) {
        stopMusicWithFade(true);
      } else if (nextPage === 0) {
        stopMusicWithFade(false);
      } else if (page === 0 || !hasStartedRef.current || audioRef.current?.paused) {
        startMusic();
      }
    },
    [isMuted, lastPage, page, startMusic, stopMusicWithFade]
  );

  useEffect(() => {
    return () => {
      clearFade();
    };
  }, [clearFade]);

  return {
    audioRef,
    audioSrc: BACKGROUND_AUDIO_URL,
    isMuted,
    isPlaying,
    toggleMute,
    notifyUserTurn,
  };
}
