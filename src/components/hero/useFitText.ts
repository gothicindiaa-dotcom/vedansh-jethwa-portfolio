import { useLayoutEffect, type RefObject } from 'react';

interface FitTextOptions {
  min?: number;
  max?: number;
}

export function useFitText<T extends HTMLElement>(ref: RefObject<T | null>, deps: readonly unknown[], { min = 9, max = 16 }: FitTextOptions = {}): void {
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const fit = () => {
      let low = min;
      let high = max;
      let best = min;
      element.style.lineHeight = '';
      while (high - low >= 0.25) {
        const size = Math.floor(((low + high) / 2) * 4) / 4;
        element.style.fontSize = `${size}px`;
        if (element.scrollHeight <= element.clientHeight + 1) {
          best = size;
          low = size + 0.25;
        } else {
          high = size - 0.25;
        }
      }
      element.style.fontSize = `${best}px`;
      if (element.scrollHeight > element.clientHeight + 1) element.style.lineHeight = '1.35';
    };

    const observer = new ResizeObserver(fit);
    observer.observe(element);
    fit();
    const fontsReady = document.fonts?.ready.then(fit);
    return () => {
      observer.disconnect();
      void fontsReady;
    };
  }, [ref, min, max, ...deps]);
}
