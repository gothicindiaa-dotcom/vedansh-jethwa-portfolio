import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type Ref } from 'react';
import { folderPath } from '@/components/hero/folderPath';
import type { HeroFolderBox } from '@/components/hero/heroLayout';

interface GlassFolderProps {
  box: HeroFolderBox;
  tabContent: ReactNode;
  children: ReactNode;
  backLayers?: boolean;
  as?: 'div' | 'button';
  selected?: boolean;
  onClick?: () => void;
  onMouseEnter?: () => void;
  style?: CSSProperties;
  ariaLabel?: string;
  className?: string;
}

export function GlassFolder({ box, tabContent, children, backLayers = true, as = 'div', selected = false, onClick, onMouseEnter, style, ariaLabel, className = '' }: GlassFolderProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const Tag = as;
  const tabPxW = size.w * box.tabW / 100;
  const tabPxH = size.h * box.tabH / 100;
  const path = folderPath(size.w, size.h, tabPxW, tabPxH);
  const clip = `path('${path}')`;
  const clipStyle = { clipPath: clip, WebkitClipPath: clip } as CSSProperties;

  useLayoutEffect(() => {
    const element = rootRef.current;
    if (!element) return;
    const measure = () => setSize({ w: element.clientWidth, h: element.clientHeight });
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={rootRef as unknown as Ref<HTMLDivElement> & Ref<HTMLButtonElement>}
      className={`gf ${as === 'button' ? 'gf-chip' : ''} ${selected ? 'is-selected' : ''} ${className}`}
      style={{ left: `${box.l}%`, top: `${box.t}%`, width: `${box.w}%`, height: `${box.h}%`, ...style }}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      aria-label={ariaLabel}
      {...(as === 'button' ? { type: 'button' } : {})}
    >
      {backLayers && <div className="gf-back gf-back-b" style={clipStyle} aria-hidden="true" />}
      {backLayers && <div className="gf-back gf-back-a" style={clipStyle} aria-hidden="true" />}
      <div className="gf-glass" style={clipStyle} aria-hidden="true" />
      <svg className="gf-outline" width={size.w} height={size.h} viewBox={`0 0 ${size.w} ${size.h}`} preserveAspectRatio="none" aria-hidden="true">
        <path d={path} />
      </svg>
      <div className="gf-tab" style={{ width: tabPxW, height: tabPxH }}>{tabContent}</div>
      <div className="gf-body" style={{ top: tabPxH }}>{children}</div>
    </Tag>
  );
}
