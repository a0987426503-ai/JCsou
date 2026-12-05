import { ref } from 'vue';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function resolveHref(absPath: string): string {
  if (!absPath.startsWith('/')) return absPath;
  if (typeof window !== 'undefined' && window.location.protocol === 'file:') {
    const relPrefix = (window as unknown as { __GLACIER_REL_ROOT__?: string }).__GLACIER_REL_ROOT__;
    if (relPrefix !== undefined) {
      const trimmed = absPath === '/' ? 'index.html' : absPath.replace(/^\/+/, '');
      return relPrefix + trimmed;
    }
  }
  return absPath;
}

export function handleSpotlightMove(event: MouseEvent): void {
  if (prefersReducedMotion()) return;
  const el = event.currentTarget as HTMLElement | null;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  el.style.setProperty('--mx', `${x}px`);
  el.style.setProperty('--my', `${y}px`);
}

let revealObserver: IntersectionObserver | null = null;

export function setupGlacierReveals(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (prefersReducedMotion()) return;
  if (!('IntersectionObserver' in window)) return;
  if (window.location.protocol === 'file:') return;

  document.documentElement.classList.add('glacier-anim-ready');

  const elements = Array.from(document.querySelectorAll<HTMLElement>('.glacier-reveal'));
  if (!elements.length) return;

  if (revealObserver) {
    revealObserver.disconnect();
  }

  const viewportH = window.innerHeight || 800;

  elements.forEach((el, idx) => {
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--glacier-reveal-delay', `${(idx % 5) * 45}ms`);
    if (rect.top > viewportH * 0.96) {
      el.classList.add('glacier-reveal-pending');
      el.classList.remove('glacier-reveal-visible');
    } else {
      el.classList.remove('glacier-reveal-pending');
      el.classList.add('glacier-reveal-visible');
    }
  });

  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLElement;
          target.classList.remove('glacier-reveal-pending');
          target.classList.add('glacier-reveal-visible');
          revealObserver?.unobserve(target);
        }
      }
    },
    { rootMargin: '0px 0px -24px 0px', threshold: 0.05 }
  );

  elements.forEach((el) => {
    if (el.classList.contains('glacier-reveal-pending')) {
      revealObserver?.observe(el);
    }
  });

  // Safety guarantee: never leave any content invisible after 1.1s
  window.setTimeout(() => {
    document.querySelectorAll<HTMLElement>('.glacier-reveal-pending').forEach((el) => {
      el.classList.remove('glacier-reveal-pending');
      el.classList.add('glacier-reveal-visible');
    });
  }, 1100);
}

const COMPARE_KEY = 'glacier_compare_slugs_v1';
const selectedSlugs = ref<string[]>(['huanqiuti', 'dalaoyun']);
let initialized = false;

export function useCompareSelection() {
  if (!initialized && typeof window !== 'undefined') {
    initialized = true;
    try {
      const saved = window.sessionStorage.getItem(COMPARE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          selectedSlugs.value = parsed.slice(0, 4);
        }
      }
    } catch {
      // ignore storage errors on file://
    }
  }

  function persist() {
    if (typeof window === 'undefined') return;
    try {
      window.sessionStorage.setItem(COMPARE_KEY, JSON.stringify(selectedSlugs.value));
    } catch {
      // ignore
    }
  }

  function toggleBrand(slug: string) {
    const idx = selectedSlugs.value.indexOf(slug);
    if (idx >= 0) {
      if (selectedSlugs.value.length <= 1) return;
      selectedSlugs.value = selectedSlugs.value.filter((s) => s !== slug);
    } else {
      if (selectedSlugs.value.length >= 4) {
        selectedSlugs.value = [...selectedSlugs.value.slice(1), slug];
      } else {
        selectedSlugs.value = [...selectedSlugs.value, slug];
      }
    }
    persist();
  }

  function setBrands(slugs: string[]) {
    selectedSlugs.value = slugs.slice(0, 4);
    persist();
  }

  return {
    selectedSlugs,
    toggleBrand,
    setBrands,
  };
}
