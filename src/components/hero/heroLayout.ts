export const HERO_LAYOUT = {
  landscape: {
    title: { l: 6.1, t: 23.7, w: 23.3, h: 18.2, tabW: 29.2, tabH: 29.1 },
    bio: { l: 6.1, t: 49.7, w: 34.6, h: 33.3, tabW: 26.3, tabH: 19.2 },
    rail: { l: 1.8, t: 41, h: 33 },
    menu: [
      { id: 'experience', l: 39.2, t: 81.5, w: 19.3, h: 9 },
      { id: 'project', l: 61.2, t: 81.5, w: 16.1, h: 9 },
      { id: 'contact', l: 79.7, t: 81.5, w: 16.2, h: 9 },
    ],
  },
  portrait: {
    title: { l: 5.6, t: 19.6, w: 52.4, h: 17.7, tabW: 52.5, tabH: 35.6 },
    bio: { l: 5, t: 71.9, w: 90.9, h: 24.1, tabW: 27.7, tabH: 22.8 },
    menu: [
      { id: 'experience', l: 9.5, t: 44.5, w: 23.1, h: 4 },
      { id: 'project', l: 9.5, t: 49.4, w: 23.1, h: 4 },
      { id: 'contact', l: 9.5, t: 54.3, w: 23.1, h: 4 },
    ],
  },
} as const;

export const CHIP_TAB = { tabW: 38, tabH: 24 } as const;

export type HeroFolderBox = {
  l: number;
  t: number;
  w: number;
  h: number;
  tabW: number;
  tabH: number;
};
