import { Check } from 'lucide-react';
import { useEffect, useRef, type CSSProperties } from 'react';
import { content } from '@/data/content';
import { GlassFolder } from '@/components/hero/GlassFolder';
import { CHIP_TAB, HERO_LAYOUT, type HeroFolderBox } from '@/components/hero/heroLayout';
import { useFitText } from '@/components/hero/useFitText';
import { usePortrait } from '@/components/hero/usePortrait';
import '@/components/hero/hero-room.css';

interface HeroRoomProps {
  menuIndex: number;
  onMenuChange: (index: number) => void;
  onMenuAction: (index: number) => void;
}

export function HeroRoom({ menuIndex, onMenuChange, onMenuAction }: HeroRoomProps) {
  const portrait = usePortrait();
  const bioRef = useRef<HTMLParagraphElement>(null);
  const layout = portrait ? HERO_LAYOUT.portrait : HERO_LAYOUT.landscape;
  useFitText(bioRef, [portrait, content.identity.bio], { min: 9, max: 16 });

  useEffect(() => {
    document.documentElement.classList.add('hero-active');
    return () => document.documentElement.classList.remove('hero-active');
  }, []);

  return (
    <section className="hero-room" aria-label="Home">
      <picture className="hero-room__bg">
        <source media="(orientation: portrait)" srcSet="/hero-portrait.jpg" />
        <img src="/hero-landscape.jpg" alt="" decoding="async" loading="eager" draggable={false} />
      </picture>
      <div className="hero-room__shade" />
      {!portrait && (
        <div className="hero-room__rail" style={{ left: `${HERO_LAYOUT.landscape.rail.l}%`, top: `${HERO_LAYOUT.landscape.rail.t}%`, height: `${HERO_LAYOUT.landscape.rail.h}%` }}>
          <span>{content.intro.archiveLabel}</span>
          <span>{content.intro.scrollHint}</span>
        </div>
      )}
      <GlassFolder
        box={layout.title}
        tabContent={<span className="gf-label">{content.intro.kicker}</span>}
        style={{ '--i': 0 } as CSSProperties}
      >
        <div className="gf-fit gf-title"><h1 className="display-title">{content.intro.title}</h1></div>
      </GlassFolder>
      <GlassFolder
        box={layout.bio}
        tabContent={<span className="gf-label"><span className="check-box"><Check size={10} /></span>{content.intro.label}</span>}
        style={{ '--i': 1 } as CSSProperties}
      >
        <p ref={bioRef} className="gf-bio">{content.identity.bio}</p>
      </GlassFolder>
      {layout.menu.map((menuItem, index) => {
        const label = content.intro.menu[index];
        const box: HeroFolderBox = { ...menuItem, ...CHIP_TAB };
        return (
          <GlassFolder
            key={menuItem.id}
            as="button"
            backLayers={false}
            selected={menuIndex === index}
            box={box}
            style={{ '--i': 2 + index } as CSSProperties}
            ariaLabel={label}
            onClick={() => onMenuAction(index)}
            onMouseEnter={() => onMenuChange(index)}
            tabContent={menuIndex === index ? <span className="menu-arrow">&gt;</span> : null}
          >
            <span className="gf-chip-label">{label}</span>
          </GlassFolder>
        );
      })}
    </section>
  );
}
