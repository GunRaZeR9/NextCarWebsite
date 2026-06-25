import { Injectable, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Injectable({ providedIn: 'root' })
export class MotionService implements OnDestroy {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private lenis: unknown = null;
  private rafId = 0;

  private get reducedMotion(): boolean {
    return this.isBrowser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  async init(): Promise<void> {
    if (!this.isBrowser) return;

    gsap.registerPlugin(ScrollTrigger);

    if (this.reducedMotion) {
      gsap.defaults({ duration: 0 });
      return;
    }

    const { default: Lenis } = await import('lenis');

    this.lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    } as ConstructorParameters<typeof Lenis>[0]);

    const raf = (time: number) => {
      (this.lenis as { raf: (t: number) => void }).raf(time);
      this.rafId = requestAnimationFrame(raf);
    };
    this.rafId = requestAnimationFrame(raf);

    // Keep ScrollTrigger in sync with Lenis
    (this.lenis as { on: (event: string, cb: () => void) => void }).on('scroll', ScrollTrigger.update);
    ScrollTrigger.defaults({ scroller: document.body });
  }

  scrollTo(target: string | HTMLElement, offset = 0): void {
    if (!this.isBrowser || !this.lenis) return;
    (this.lenis as { scrollTo: (t: unknown, opts: object) => void }).scrollTo(target, { offset });
  }

  // Stagger reveal — cards, grid items
  revealStagger(elements: HTMLElement[] | NodeListOf<Element>, fromY = 40, stagger = 0.08): void {
    if (!this.isBrowser || this.reducedMotion) return;
    gsap.from(elements, {
      y: fromY,
      opacity: 0,
      duration: 0.7,
      stagger,
      ease: 'power2.out',
      clearProps: 'all',
    });
  }

  // Split-text hero reveal
  revealHero(element: HTMLElement): void {
    if (!this.isBrowser || this.reducedMotion) return;
    gsap.from(element, {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
    });
  }

  ngOnDestroy(): void {
    if (this.isBrowser) cancelAnimationFrame(this.rafId);
    (this.lenis as { destroy?: () => void } | null)?.destroy?.();
  }
}
