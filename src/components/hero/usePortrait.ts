import { useSyncExternalStore } from 'react';

const query = '(orientation: portrait)';

function subscribe(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined;
  const mediaQuery = window.matchMedia(query);
  mediaQuery.addEventListener('change', onStoreChange);
  return () => mediaQuery.removeEventListener('change', onStoreChange);
}

function getSnapshot(): boolean {
  return typeof window !== 'undefined' && window.matchMedia(query).matches;
}

function getServerSnapshot(): boolean {
  return false;
}

export function usePortrait(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
