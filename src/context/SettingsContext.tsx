import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type TextSize = 'small' | 'normal' | 'large';

export interface Settings {
  particles: boolean;
  animations: boolean;
  glass: boolean;
  sound: boolean;
  music: boolean;
  showreelAutoplay: boolean;
  textSize: TextSize;
  musicVolume: number;
}

export const defaultSettings: Settings = {
  particles: true,
  animations: true,
  glass: true,
  sound: true,
  music: false,
  showreelAutoplay: true,
  textSize: 'normal',
  musicVolume: 25,
};

const STORAGE_KEY = 'vj-settings';

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Settings> & { autoplay?: boolean };
      if (parsed.autoplay !== undefined && parsed.showreelAutoplay === undefined) parsed.showreelAutoplay = parsed.autoplay;
      delete parsed.autoplay;
      return { ...defaultSettings, ...parsed };
    }
  } catch { /* corrupted storage */ }
  return { ...defaultSettings };
}

export function applySettingsToDocument(settings: Settings) {
  const root = document.documentElement;
  root.dataset.particles = settings.particles ? 'on' : 'off';
  root.dataset.animations = settings.animations ? 'on' : 'off';
  root.dataset.glass = settings.glass ? 'on' : 'off';
  root.dataset.text = settings.textSize;
  root.style.fontSize = settings.textSize === 'small' ? '15px' : settings.textSize === 'large' ? '18px' : '16px';
}

interface SettingsContextValue {
  settings: Settings;
  update: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  reset: () => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(loadSettings);

  useEffect(() => {
    applySettingsToDocument(settings);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch { /* storage blocked */ }
  }, [settings]);

  const value = useMemo<SettingsContextValue>(() => ({
    settings,
    update: (key, next) => setSettings((current) => ({ ...current, [key]: next })),
    reset: () => setSettings({ ...defaultSettings }),
  }), [settings]);

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsContextValue {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used inside SettingsProvider');
  return context;
}
