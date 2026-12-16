import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger, Flip);

export interface ActInfo {
  number: string;
  label: string;
  prompt: string;
}

export const ACT_META: Record<number, ActInfo> = {
  1: { number: '01', label: 'OVERTURE', prompt: 'SCROLL TO DISCOVER ↓' },
  2: { number: '02', label: 'STORY', prompt: 'MY PHILOSOPHY ↓' },
  3: { number: '03', label: 'CAPABILITIES', prompt: 'WHAT I BUILD ↓' },
  4: { number: '04', label: 'PROJECTS', prompt: 'LATERAL TRACK ↔' },
  5: { number: '05', label: 'APPROACH', prompt: 'HOW I ENGINEER ↓' },
  6: { number: '06', label: 'EXPLORATION', prompt: 'AREAS OF CURIOSITY' },
  7: { number: '07', label: 'CONTACT', prompt: 'COLLABORATE ↗' },
};

interface SmoothScrollContextValue {
  lenisRef: React.MutableRefObject<Lenis | null>;
  velocityRef: React.MutableRefObject<number>;
  scrollProgress: number;
  activeAct: number;
  setActiveAct: (act: number) => void;
  isLocked: boolean;
  pauseScroll: () => void;
  resumeScroll: () => void;
  scrollToTarget: (target: string | number | HTMLElement, offset?: number) => void;
  refreshScrollTrigger: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const velocityRef = useRef<number>(0);
  const prefersReduced = useReducedMotion();

  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeAct, setActiveAct] = useState<number>(1);
  const [isLocked, setIsLocked] = useState<boolean>(false);

  useEffect(() => {
    ScrollTrigger.config({
      ignoreMobileResize: true,
    });

    const lenis = new Lenis({
      duration: prefersReduced ? 0.01 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReduced,
      touchMultiplier: 1.15,
    });

    lenisRef.current = lenis;

    const onLenisScroll = ({
      scroll,
      limit,
      velocity,
    }: {
      scroll: number;
      limit: number;
      velocity: number;
    }) => {
      ScrollTrigger.update();
      velocityRef.current = velocity;
      const ratio = limit > 0 ? Math.min(1, Math.max(0, scroll / limit)) : 0;
      setScrollProgress(Math.round(ratio * 100));
    };

    lenis.on('scroll', onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let fontsCancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!fontsCancelled) {
          ScrollTrigger.refresh();
        }
      });
    }

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      fontsCancelled = true;
      window.removeEventListener('resize', handleResize);
      gsap.ticker.remove(tick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReduced]);

  const pauseScroll = useCallback(() => {
    setIsLocked(true);
    lenisRef.current?.stop();
  }, []);

  const resumeScroll = useCallback(() => {
    setIsLocked(false);
    lenisRef.current?.start();
  }, []);

  const scrollToTarget = useCallback(
    (target: string | number | HTMLElement, offset = 0) => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target, {
          offset,
          duration: prefersReduced ? 0 : 1.25,
          immediate: prefersReduced,
        });
        return;
      }

      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: prefersReduced ? 'auto' : 'smooth' });
      } else if (typeof target === 'string') {
        const el = document.querySelector(target);
        el?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      } else {
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      }
    },
    [prefersReduced]
  );

  const refreshScrollTrigger = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  const value = useMemo(
    () => ({
      lenisRef,
      velocityRef,
      scrollProgress,
      activeAct,
      setActiveAct,
      isLocked,
      pauseScroll,
      resumeScroll,
      scrollToTarget,
      refreshScrollTrigger,
    }),
    [
      scrollProgress,
      activeAct,
      isLocked,
      pauseScroll,
      resumeScroll,
      scrollToTarget,
      refreshScrollTrigger,
    ]
  );

  return (
    <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error('useSmoothScroll must be used inside SmoothScrollProvider');
  }
  return ctx;
}
