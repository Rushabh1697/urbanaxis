import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Chapter from './chapters';
import { STORY } from './storyContent';
import { BAR_HEIGHT } from '../components/useScrollToSection';

// No scroll-linked animation for reduced motion, or when the screen is too short for a sticky drawing.
const STILL_QUERY = '(prefers-reduced-motion: reduce), (max-height: 520px)';
const POSTER = '/images/house-poster.png';
const DESCRIPTION =
  'Line drawing of a two-storey, flat-roofed house that builds up as you read: the plot, the foundation, the structure, the rooms, the details, and finally the completed house with planting.';

const loadScene = () => import('./houseScene');

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener('change', update);
    return () => list.removeEventListener('change', update);
  }, [query]);
  return matches;
}

const HouseStory = ({ onOpenConsultation }) => {
  const rootRef = useRef(null);
  const visualRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const progressRef = useRef(STORY.map(() => 0));
  const [activeStep, setActiveStep] = useState(0);
  const [failed, setFailed] = useState(false);
  const [stills, setStills] = useState([]);
  const prefersStill = useMediaQuery(STILL_QUERY);
  const mode = failed ? 'poster' : prefersStill ? 'static' : 'live';

  // Live drawing: load Three.js only as the story gets close.
  useEffect(() => {
    if (mode !== 'live') return undefined;
    let cancelled = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        loadScene()
          .then(({ createHouseScene }) => {
            if (cancelled) return;
            sceneRef.current = createHouseScene(canvasRef.current);
            sceneRef.current.setProgress(progressRef.current);
          })
          .catch((error) => {
            console.warn('House drawing unavailable, showing the still image.', error);
            if (!cancelled) setFailed(true);
          });
      },
      { rootMargin: '100% 0px' },
    );
    observer.observe(rootRef.current);
    return () => {
      cancelled = true;
      observer.disconnect();
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [mode]);

  // Still mode: render one picture per stage, then release the renderer.
  useEffect(() => {
    if (mode !== 'static') return undefined;
    let cancelled = false;
    loadScene()
      .then(({ createHouseScene }) => {
        if (cancelled) return;
        const width = Math.min(900, Math.max(360, Math.round(rootRef.current.clientWidth)));
        const stage = document.createElement('div');
        stage.style.cssText = `position:fixed;left:-10000px;top:0;width:${width}px;height:${Math.round(width * 0.7)}px`;
        document.body.appendChild(stage);
        try {
          const scene = createHouseScene(stage);
          setStills(STORY.map((_, i) => scene.snapshot(i)));
          scene.dispose();
        } finally {
          stage.remove();
        }
      })
      .catch((error) => {
        console.warn('House drawing unavailable, showing the still image.', error);
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [mode]);

  // Each step's scroll range draws its own stage; scrolling back erases it.
  useGSAP(
    () => {
      if (mode !== 'live') return;
      // Checked on every refresh, so rotating or resizing keeps the reader's place.
      const wide = () => window.matchMedia('(min-width: 1024px)').matches;
      // Where a step's heading sits when it has just cleared the top bar (and drawing panel).
      const readingLine = () => BAR_HEIGHT + (wide() ? 0 : visualRef.current.offsetHeight + 16);

      gsap.utils.toArray('[data-stage]', rootRef.current).forEach((step, index) => {
        const state = { value: 0 };
        progressRef.current[index] = 0;
        step.removeAttribute('data-active');
        gsap.to(state, {
          value: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: step,
            start: () => (wide() ? 'top 75%' : 'top bottom'),
            end: () => `top ${readingLine()}px`,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            progressRef.current[index] = state.value;
            sceneRef.current?.setProgress(progressRef.current);
          },
        });
        ScrollTrigger.create({
          trigger: step,
          start: () => (wide() ? 'top 60%' : 'top 85%'),
          end: () => (wide() ? 'bottom 60%' : 'bottom 85%'),
          onToggle: ({ isActive }) => {
            step.toggleAttribute('data-active', isActive);
            if (isActive) setActiveStep(index);
          },
        });
      });
      sceneRef.current?.setProgress(progressRef.current);
    },
    { scope: rootRef, dependencies: [mode], revertOnUpdate: true },
  );

  // Switching layouts moves everything, so measure again.
  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [mode, stills.length]);

  const current = STORY[activeStep];
  const isStill = mode === 'static';

  return (
    <div ref={rootRef} data-story-mode={mode} className="relative bg-surface border-t border-white/5">
      <p className="sr-only">{DESCRIPTION}</p>
      <div className={`max-w-[1560px] mx-auto ${isStill ? '' : 'lg:grid lg:grid-cols-12'}`}>
        {!isStill && (
          <div
            ref={visualRef}
            data-story-visual
            aria-hidden="true"
            className="sticky top-[72px] z-10 h-[42svh] bg-surface border-b border-white/5 lg:order-2 lg:col-span-7 lg:self-start lg:h-[calc(100svh-72px)] lg:border-b-0"
          >
            {mode === 'live' ? (
              <div ref={canvasRef} className="story-canvas absolute inset-x-2 top-2 bottom-12 lg:inset-x-6 lg:top-8 lg:bottom-24" />
            ) : (
              <img src={POSTER} alt="" className="story-canvas absolute inset-0 w-full h-full object-contain p-4" />
            )}
            {mode === 'live' && (
              <div className="absolute inset-x-6 bottom-3 lg:inset-x-12 lg:bottom-10 flex items-center justify-between gap-4">
                <span className="font-label-sm text-[10px] md:text-xs uppercase tracking-[0.3em] whitespace-nowrap text-on-surface-variant/80">
                  {current.stage}
                </span>
                <span className="flex gap-1.5">
                  {STORY.map((step, i) => (
                    <span
                      key={step.id}
                      className={`h-px w-5 md:w-8 transition-colors duration-500 ${i <= activeStep ? 'bg-secondary' : 'bg-white/15'}`}
                    />
                  ))}
                </span>
              </div>
            )}
          </div>
        )}

        <div className={isStill ? '' : 'lg:order-1 lg:col-span-5'}>
          {STORY.map((step, index) => (
            <section
              key={step.id}
              id={step.id}
              data-stage={index}
              data-nav={step.nav}
              aria-labelledby={`${step.id}-title`}
              className={
                isStill
                  ? 'grid gap-10 lg:grid-cols-2 lg:items-start px-margin-mobile md:px-14 py-16 md:py-24 border-b border-white/5'
                  : 'story-step flex flex-col justify-center px-margin-mobile md:px-14 lg:pr-6 xl:pl-20 py-16 md:py-24 min-h-[60svh] lg:min-h-[calc(100svh-72px)]'
              }
            >
              {isStill && (
                <figure className="aspect-[10/7] w-full max-w-3xl mx-auto lg:order-2">
                  {stills[index] && (
                    <img src={stills[index]} alt={`House drawing: ${step.stage.toLowerCase()}`} className="story-canvas w-full h-full object-contain" />
                  )}
                </figure>
              )}
              <Chapter step={step} number={index + 1} onAction={onOpenConsultation} />
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HouseStory;
