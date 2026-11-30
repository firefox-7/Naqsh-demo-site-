import { useEffect, useRef, useCallback } from 'react';
import { PHOTO_FOCUS } from '../config.js';
import { createMistProgram } from './mistShader.js';

// Run the 1400ms mist-clearing intro on first page load only
let hasPlayedHeroIntro = false;

function parseFocusPercent(focusStr) {
  const parts = String(focusStr || '60% 35%')
    .trim()
    .split(/\s+/);
  const fx = parseFloat(parts[0]) / 100;
  const fy = parseFloat(parts[1] ?? '35%') / 100;
  return {
    fx: Number.isFinite(fx) ? fx : 0.6,
    fy: Number.isFinite(fy) ? fy : 0.35,
  };
}

export function useHeroScene() {
  const heroRef = useRef(null);
  const skyCanvasRef = useRef(null);
  const photoStageRef = useRef(null);
  const photoCoordRef = useRef(null);
  const imgRef = useRef(null);
  const bloomRef = useRef(null);
  const mistWrapRef = useRef(null);
  const mistCanvasRef = useRef(null);
  const fallbackMistRef = useRef(null);

  // Mutable animation controller ref so tap handler can trigger puffs without React state
  const ctrlRef = useRef({
    triggerPuff: () => {},
  });

  const handlePhotoTap = useCallback(() => {
    ctrlRef.current.triggerPuff();
  }, []);

  useEffect(() => {
    const heroEl = heroRef.current;
    const skyCanvas = skyCanvasRef.current;
    const photoStageEl = photoStageRef.current;
    const photoCoordEl = photoCoordRef.current;
    const imgEl = imgRef.current;
    const bloomEl = bloomRef.current;
    const mistWrapEl = mistWrapRef.current;
    const mistCanvas = mistCanvasRef.current;

    if (!heroEl || !photoStageEl || !photoCoordEl || !imgEl) return;

    let unmounted = false;
    const mqReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let isReducedMotion = Boolean(mqReduced?.matches);

    const { fx, fy } = parseFocusPercent(PHOTO_FOCUS);
    const IMG_NAT_W = 1485;
    const IMG_NAT_H = 1536;

    let heroHeight = heroEl.offsetHeight || 600;

    // Keep photoCoordEl at exact image aspect ratio (1485:1536) covering photoStageEl at PHOTO_FOCUS
    // while guaranteeing the vertical span from the red NAQSH sign (y=11%) to the bottom of the blue board (y=85%) stays in frame
    const syncPhotoGeometry = () => {
      if (unmounted) return;
      heroHeight = heroEl.offsetHeight || 600;
      const cw = photoStageEl.clientWidth || window.innerWidth;
      const ch = photoStageEl.clientHeight || 360;
      const scale = Math.max(cw / IMG_NAT_W, ch / IMG_NAT_H);
      const bw = Math.ceil(IMG_NAT_W * scale);
      const bh = Math.ceil(IMG_NAT_H * scale);
      const bx = Math.round((cw - bw) * fx);

      // Anchor vertical focus so both the red NAQSH roof sign and all 11 rows of the blue board remain inside the unmasked zone
      let by = Math.round((ch - bh) * Math.max(fy, 0.52));
      const minBoardBottom = ch * 0.87;
      if (bh * 0.84 + by > minBoardBottom) {
        by = Math.round(minBoardBottom - bh * 0.84);
      }
      const maxSignTop = ch * 0.05;
      if (bh * 0.11 + by < maxSignTop) {
        by = Math.round(maxSignTop - bh * 0.11);
      }

      photoCoordEl.style.width = `${bw}px`;
      photoCoordEl.style.height = `${bh}px`;
      photoCoordEl.style.transform = `translate3d(${bx}px, ${by}px, 0)`;
    };

    syncPhotoGeometry();

    // Draw photo once into 40px-wide offscreen sky canvas after img.decode()
    const drawSkyCanvas = () => {
      if (unmounted || !skyCanvas || !imgEl) return;
      try {
        const w = 40;
        const h = Math.max(
          24,
          Math.round((40 * IMG_NAT_H) / IMG_NAT_W)
        );
        if (skyCanvas.width !== w) skyCanvas.width = w;
        if (skyCanvas.height !== h) skyCanvas.height = h;
        const ctx = skyCanvas.getContext('2d', { alpha: false });
        if (ctx) {
          ctx.drawImage(imgEl, 0, 0, w, h);
        }
      } catch {
        // Ignore if image not yet ready
      }
    };

    // WebGL2 setup & fallback state
    let gl = null;
    let mistProg = null;
    let useFallback = false;
    let currentOctaves = window.innerWidth >= 821 ? 5 : 4;
    let widthScale = 1.0;

    const activateFallback = () => {
      if (useFallback) return;
      useFallback = true;
      heroEl.classList.add('use-mist-fallback');
      if (mistProg) {
        mistProg.dispose();
        mistProg = null;
      }
      if (gl) {
        try {
          gl.getExtension('WEBGL_lose_context')?.loseContext();
        } catch {
          // Ignore
        }
        gl = null;
      }
    };

    const syncMistCanvasSize = () => {
      if (!mistCanvas || useFallback) return;
      const isDesktop = window.innerWidth >= 821;
      const baseW = isDesktop ? 640 : Math.min(window.innerWidth, 360);
      const targetW = Math.max(220, Math.round(baseW * widthScale));
      const stageW = photoStageEl.clientWidth || window.innerWidth;
      const stageH = (photoStageEl.clientHeight || 360) * 0.55;
      const aspect = stageH / Math.max(1, stageW);
      const targetH = Math.max(110, Math.round(targetW * aspect));

      if (mistCanvas.width !== targetW || mistCanvas.height !== targetH) {
        mistCanvas.width = targetW;
        mistCanvas.height = targetH;
      }
    };

    if (mistCanvas) {
      try {
        gl = mistCanvas.getContext('webgl2', {
          alpha: true,
          premultipliedAlpha: true,
          antialias: false,
          depth: false,
          stencil: false,
          powerPreference: 'low-power',
        });
        if (!gl) {
          activateFallback();
        } else {
          syncMistCanvasSize();
          mistProg = createMistProgram(gl, currentOctaves);
          if (!mistProg) {
            activateFallback();
          }
        }
      } catch {
        activateFallback();
      }
    } else {
      activateFallback();
    }

    const onContextLost = (e) => {
      e.preventDefault();
      activateFallback();
    };
    mistCanvas?.addEventListener('webglcontextlost', onContextLost, false);

    const renderMistFrame = (timeSec, surgeVal) => {
      if (useFallback || !gl || !mistProg || !mistCanvas) {
        if (fallbackMistRef.current) {
          const boost = Math.min(1, 0.78 + surgeVal * 0.22);
          fallbackMistRef.current.style.opacity = boost.toFixed(3);
        }
        return;
      }
      const w = mistCanvas.width;
      const h = mistCanvas.height;
      gl.viewport(0, 0, w, h);
      gl.useProgram(mistProg.program);
      if (mistProg.vao) gl.bindVertexArray(mistProg.vao);
      gl.uniform2f(mistProg.uR, w, h);
      gl.uniform1f(mistProg.uT, timeSec);
      gl.uniform1f(mistProg.uS, surgeVal);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    // Clock & animation state (NEVER stored in React state)
    let rafId = null;
    let isInView = true;
    let isPaused = false;
    let simTimeSec = 0;
    let lastRafNow = performance.now();
    let frameTick = 0;

    // Intro state (1400ms on first load after img.decode())
    let isIntroActive = false;
    let introElapsedMs = 0;
    const INTRO_DURATION_MS = 1400;

    // Tap puff state (350ms rise to .45, 900ms return to 0)
    let isPuffActive = false;
    let puffElapsedMs = 0;
    const PUFF_RISE_MS = 350;
    const PUFF_FALL_MS = 900;
    const PUFF_TOTAL_MS = PUFF_RISE_MS + PUFF_FALL_MS;

    // Scroll parallax state
    let scrollDirty = true;

    // Adaptive quality tracking over drawn frames
    let drawnFrameCount = 0;
    let accumulatedFrameMs = 0;
    let qualityStage = 0; // 0 = initial, 1 = downgraded once, 2 = done

    const applyScrollParallax = () => {
      const sy = window.scrollY || window.pageYOffset || 0;
      const clamped = Math.min(Math.max(0, sy), heroHeight);
      const photoPar = clamped * 0.08;
      const mistPar = sy * 0.14;
      heroEl.style.setProperty('--par', `${photoPar.toFixed(2)}px`);
      if (mistWrapEl) {
        mistWrapEl.style.transform = `translate3d(0, ${mistPar.toFixed(2)}px, 0)`;
      }
      scrollDirty = false;
    };

    // Set initial CSS variables before decode completes
    if (isReducedMotion) {
      heroEl.classList.add('hero-reduced-motion');
      heroEl.style.setProperty('--intro', '1');
      heroEl.style.setProperty('--par', '0px');
    } else if (!hasPlayedHeroIntro) {
      heroEl.style.setProperty('--intro', '0');
      heroEl.style.setProperty('--par', '0px');
      heroEl.classList.add('is-intro-running');
      if (bloomEl) {
        bloomEl.style.opacity = '0';
        bloomEl.style.animation = 'none';
      }
      renderMistFrame(0, 1.0);
    } else {
      heroEl.style.setProperty('--intro', '1');
      heroEl.style.setProperty('--par', '0px');
    }

    const tick = (now) => {
      if (unmounted || isPaused) {
        rafId = null;
        return;
      }

      const rawDtMs = Math.max(0, Math.min(100, now - lastRafNow));
      lastRafNow = now;
      frameTick++;

      if (scrollDirty) {
        applyScrollParallax();
      }

      if (isReducedMotion) {
        renderMistFrame(0, 0);
        rafId = null;
        return;
      }

      simTimeSec += rawDtMs * 0.001;
      let surgeS = 0;
      const highRate = isIntroActive || isPuffActive;

      if (isIntroActive) {
        introElapsedMs += rawDtMs;
        const p = Math.min(1, introElapsedMs / INTRO_DURATION_MS);
        // Ease-out for mist clearing (1 -> 0)
        const inv = 1 - p;
        surgeS = inv * inv;
        // Ease-out cubic for photo rise & fade (0 -> 1)
        const introEase = 1 - inv * inv * inv;
        heroEl.style.setProperty('--intro', introEase.toFixed(4));

        // Bloom fades in during the last 600ms (800ms -> 1400ms)
        if (bloomEl) {
          if (introElapsedMs < 800) {
            bloomEl.style.opacity = '0';
          } else {
            const bp = Math.min(1, (introElapsedMs - 800) / 600);
            bloomEl.style.opacity = (bp * 0.72).toFixed(3);
          }
        }

        if (introElapsedMs >= INTRO_DURATION_MS) {
          isIntroActive = false;
          surgeS = 0;
          heroEl.style.setProperty('--intro', '1');
          heroEl.classList.remove('is-intro-running');
          if (bloomEl) {
            bloomEl.style.opacity = '';
            bloomEl.style.animation = '';
          }
        }
      } else if (isPuffActive) {
        puffElapsedMs += rawDtMs;
        if (puffElapsedMs <= PUFF_RISE_MS) {
          const pr = puffElapsedMs / PUFF_RISE_MS;
          const easeOut = 1 - (1 - pr) * (1 - pr);
          surgeS = 0.45 * easeOut;
          if (bloomEl) {
            const b = 0.72 + (0.95 - 0.72) * easeOut;
            bloomEl.style.opacity = b.toFixed(3);
          }
        } else if (puffElapsedMs < PUFF_TOTAL_MS) {
          const pf = (puffElapsedMs - PUFF_RISE_MS) / PUFF_FALL_MS;
          // Smooth ease-in-out return to 0
          const easeInOut = 0.5 * (1 + Math.cos(Math.PI * pf));
          surgeS = 0.45 * easeInOut;
          if (bloomEl) {
            const b = 0.72 + (0.95 - 0.72) * easeInOut;
            bloomEl.style.opacity = b.toFixed(3);
          }
        } else {
          isPuffActive = false;
          puffElapsedMs = 0;
          surgeS = 0;
          if (bloomEl) {
            bloomEl.style.opacity = '';
          }
        }
      }

      // Idle draws every 2nd frame (~30fps); intro and puff draw every frame
      const shouldDraw = highRate || (frameTick & 1) === 0;

      if (shouldDraw) {
        renderMistFrame(simTimeSec, surgeS);

        // Adaptive quality check over the first 90 drawn frames
        if (!useFallback && qualityStage < 2 && rawDtMs > 0) {
          drawnFrameCount++;
          accumulatedFrameMs += rawDtMs;

          const sampleTarget = qualityStage === 0 ? 90 : 60;
          if (drawnFrameCount >= sampleTarget) {
            const avgMs = accumulatedFrameMs / drawnFrameCount;
            drawnFrameCount = 0;
            accumulatedFrameMs = 0;

            if (avgMs > 28) {
              if (qualityStage === 0) {
                // Cut canvas width by 25% (min 220) and set OCT to 3
                qualityStage = 1;
                widthScale = 0.75;
                currentOctaves = 3;
                syncMistCanvasSize();
                if (gl) {
                  const downgraded = createMistProgram(gl, 3);
                  if (downgraded) {
                    mistProg?.dispose();
                    mistProg = downgraded;
                  }
                }
              } else {
                // Still slow: switch to the CSS gradient fallback
                qualityStage = 2;
                activateFallback();
              }
            } else {
              qualityStage = 2;
            }
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (unmounted || isPaused) return;
      if (rafId === null) {
        lastRafNow = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const syncPauseState = () => {
      const nextPaused = !isInView || document.hidden;
      if (nextPaused === isPaused) return;
      isPaused = nextPaused;
      heroEl.classList.toggle('hero-paused', isPaused);
      if (isPaused) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    // Trigger mist puff on photo tap/click (ignored if intro or puff is already running)
    ctrlRef.current.triggerPuff = () => {
      if (
        unmounted ||
        isReducedMotion ||
        isPaused ||
        isIntroActive ||
        isPuffActive
      ) {
        return;
      }
      isPuffActive = true;
      puffElapsedMs = 0;
      startLoop();
    };

    // Decode image, draw 40px sky canvas, and launch intro / loop
    const initAfterDecode = () => {
      if (unmounted) return;
      drawSkyCanvas();
      syncPhotoGeometry();
      applyScrollParallax();

      if (isReducedMotion) {
        renderMistFrame(0, 0);
        return;
      }

      if (!hasPlayedHeroIntro) {
        hasPlayedHeroIntro = true;
        isIntroActive = true;
        introElapsedMs = 0;
      }
      startLoop();
    };

    if (typeof imgEl.decode === 'function') {
      imgEl
        .decode()
        .then(initAfterDecode)
        .catch(() => {
          initAfterDecode();
        });
    } else if (imgEl.complete) {
      initAfterDecode();
    } else {
      imgEl.addEventListener('load', initAfterDecode, { once: true });
    }

    // One passive scroll listener throttled with rAF
    const onScroll = () => {
      scrollDirty = true;
      if (isReducedMotion && !isPaused) {
        applyScrollParallax();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // ResizeObserver for photo geometry & mist canvas sizing
    const ro = new ResizeObserver(() => {
      syncPhotoGeometry();
      syncMistCanvasSize();
      scrollDirty = true;
      if (isReducedMotion) {
        renderMistFrame(0, 0);
      }
    });
    ro.observe(heroEl);
    ro.observe(photoStageEl);

    // IntersectionObserver to pause drawing and CSS loops when off-screen
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isInView = entry.isIntersecting;
          syncPauseState();
        });
      },
      { threshold: 0.01 }
    );
    io.observe(heroEl);

    // Visibilitychange listener
    const onVisibilityChange = () => {
      syncPauseState();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // Reduced motion listener
    const onReducedMotionChange = (e) => {
      isReducedMotion = Boolean(e.matches);
      heroEl.classList.toggle('hero-reduced-motion', isReducedMotion);
      if (isReducedMotion) {
        isIntroActive = false;
        isPuffActive = false;
        heroEl.classList.remove('is-intro-running');
        heroEl.style.setProperty('--intro', '1');
        if (bloomEl) {
          bloomEl.style.opacity = '';
          bloomEl.style.animation = '';
        }
        renderMistFrame(0, 0);
        stopLoop();
      } else {
        startLoop();
      }
    };
    mqReduced?.addEventListener?.('change', onReducedMotionChange);

    return () => {
      unmounted = true;
      stopLoop();
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      mqReduced?.removeEventListener?.('change', onReducedMotionChange);
      mistCanvas?.removeEventListener('webglcontextlost', onContextLost);
      ro.disconnect();
      io.disconnect();
      if (mistProg) {
        mistProg.dispose();
        mistProg = null;
      }
      if (gl) {
        try {
          gl.getExtension('WEBGL_lose_context')?.loseContext();
        } catch {
          // Ignore
        }
        gl = null;
      }
    };
  }, []);

  return {
    heroRef,
    skyCanvasRef,
    photoStageRef,
    photoCoordRef,
    imgRef,
    bloomRef,
    mistWrapRef,
    mistCanvasRef,
    fallbackMistRef,
    handlePhotoTap,
  };
}
