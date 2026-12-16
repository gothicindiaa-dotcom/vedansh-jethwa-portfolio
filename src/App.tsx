import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronRight,
  ExternalLink,
  GalleryHorizontalEnd,
  Mail,
  Pause,
  Play,
  Send,
  UserRound,
} from 'lucide-react';
import { FaDiscord, FaInstagram, FaWhatsapp, FaXTwitter } from 'react-icons/fa6';
import { type FormEvent, type PointerEvent as ReactPointerEvent, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { SafeImage } from '@/components/SafeImage';
import { VideoLightbox } from '@/components/VideoLightbox';
import { VideoPlayer } from '@/components/VideoPlayer';
import { PhotographyGallery, PhotoCollageCard, ViewAllPhotosCard } from '@/components/PhotographyGallery';
import { collagePhotos, individualPhotos, photography, type PhotoAsset } from '@/data/photos';
import { content, type ExperienceItem, type Project, type ProjectCategory, type Screen, type Skill, type SocialPlatform } from '@/data/content';

type FilterValue = 'all' | ProjectCategory;

type LightboxItem = Project | PhotoAsset;

const pageTransition = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.4, ease: 'easeOut' as const },
};

const menuTargets: Screen[] = ['profile', 'project', 'contact'];

const showreelProject: Project = {
  id: 'showreel',
  title: content.showreel.title,
  category: 'video',
  type: 'video',
  source: 'local',
  src: content.showreel.video,
  thumbnail: content.showreel.thumbnail,
  alt: content.showreel.title,
  client: content.identity.name,
  orientation: 'landscape',
  year: '2025',
  description: content.showreel.title,
};

const socialLinks: Array<{ platform: SocialPlatform; name: string; href: string }> = [
  { platform: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/rukute.111/' },
  { platform: 'x', name: 'X', href: 'https://x.com/vedansh574' },
  { platform: 'discord', name: 'Discord', href: 'https://discord.gg/wvVwnppK' },
  { platform: 'whatsapp', name: 'WhatsApp', href: 'https://wa.me/message/BUTFJRRCJNF6N1' },
];

function App() {
  const [screen, setScreen] = useState<Screen>('intro');
  const [menuIndex, setMenuIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<LightboxItem | null>(null);
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>(content.projects);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = content.seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', content.seo.description);
  }, []);

  const handleMenuAction = useCallback((index: number) => {
    setScreen(menuTargets[index] ?? 'profile');
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
      if (screen !== 'intro') return;
      if (event.key === 'ArrowDown') setMenuIndex((index) => (index + 1) % content.intro.menu.length);
      if (event.key === 'ArrowUp') setMenuIndex((index) => (index - 1 + content.intro.menu.length) % content.intro.menu.length);
      if (event.key === 'Enter') handleMenuAction(menuIndex);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuIndex, screen, handleMenuAction]);

  const navigate = (nextScreen: Screen) => {
    setScreen(nextScreen);
    setSelectedProject(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGlassPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const glass = target.closest<HTMLElement>('.glass');
    if (!glass) return;
    const rect = glass.getBoundingClientRect();
    glass.style.setProperty('--pointer-x', `${((event.clientX - rect.left) / rect.width) * 100}%`);
    glass.style.setProperty('--pointer-y', `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="app-shell" onPointerMove={handleGlassPointerMove}>
      <div className="particle-field" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /></div>
      <div className="noise" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-one" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-two" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-three" aria-hidden="true" />
      <header className="topbar">
        <button type="button" className="monogram" aria-label="Return to intro" onClick={() => navigate('intro')}>
          {content.identity.initials}<span className="monogram-dot">.</span>
        </button>
        {screen === 'intro' && (
          <div className="topbar-meta" aria-label={content.identity.topbarLabel}>
            <span className="topbar-meta-label">{content.identity.topbarLabel}</span>
            <span className="status-dot" aria-hidden="true" />
          </div>
        )}
        {screen !== 'intro' && (
          <nav className="nav-bar glass" aria-label="Primary navigation">
            {content.navigation.map((item) => (
              <button key={item.id} type="button" className={`nav-item ${screen === item.id ? 'active' : ''}`} onClick={() => navigate(item.id)}>
                {screen === item.id && <motion.span layoutId="active-tab" className="nav-active-blob" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
                <span className="nav-icon"><NavIcon id={item.id} /></span><span className="nav-number">{item.number}</span><span className="nav-label nav-label-desktop">{item.label}</span><span className="nav-label nav-label-mobile">{item.mobileLabel}</span>
              </button>
            ))}
          </nav>
        )}
      </header>

      <main className="screen-stage">
        <AnimatePresence mode="wait">
          {screen === 'intro' && <IntroScreen key="intro" menuIndex={menuIndex} onMenuChange={setMenuIndex} onMenuAction={handleMenuAction} prefersReducedMotion={Boolean(prefersReducedMotion)} />}
          {screen === 'profile' && <ProfileScreen key="profile" prefersReducedMotion={Boolean(prefersReducedMotion)} />}
          {screen === 'project' && <ProjectScreen key="project" onSelect={(item, items) => { setSelectedProject(item); setLightboxItems(items); }} prefersReducedMotion={Boolean(prefersReducedMotion)} />}
          {screen === 'contact' && <ContactScreen key="contact" />}
        </AnimatePresence>
      </main>

      <VideoLightbox item={selectedProject} items={lightboxItems} onClose={() => setSelectedProject(null)} onChange={setSelectedProject} />
    </div>
    </MotionConfig>
  );
}

function NavIcon({ id }: { id: Screen }) {
  if (id === 'profile') return <UserRound size={16} />;
  if (id === 'project') return <GalleryHorizontalEnd size={16} />;
  return <Mail size={16} />;
}

interface IntroScreenProps {
  menuIndex: number;
  onMenuChange: (index: number) => void;
  onMenuAction: (index: number) => void;
  prefersReducedMotion: boolean;
}

function IntroScreen({ menuIndex, onMenuChange, onMenuAction, prefersReducedMotion }: IntroScreenProps) {
  return (
    <motion.section className="intro-screen" {...(prefersReducedMotion ? {} : pageTransition)} aria-label="Portfolio introduction">
      <div className="intro-layout">
        <div className="intro-hero-wrap" aria-hidden="true">
          <div className="intro-hero-glow-crimson" />
          <div className="intro-hero-glow-blue" />
          <motion.img
            src={content.identity.workspaceHero}
            alt="Vedansh's video editing workspace"
            className="intro-hero-img"
            loading="eager"
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
            {...(prefersReducedMotion ? {} : {
              initial: { y: 24, scale: 0.96 },
              animate: { y: 0, scale: 1 },
              transition: { duration: 0.7, ease: 'easeOut' },
            })}
          />
        </div>
        <div className="intro-copy">
          <div className="intro-title-row">
            <div>
              <p className="section-kicker">{content.intro.kicker}</p>
              <h1 className="display-title">{content.intro.title}</h1>
            </div>
            <div className="title-year">{content.intro.year}</div>
          </div>
          <div className="creator-check"><span className="check-box"><Check size={10} /></span><span>{content.intro.label}</span></div>
          <p className="intro-bio">{content.identity.bio}</p>
          <div className="menu-list" role="menu" aria-label="Intro menu">
            {content.intro.menu.map((item, index) => (
              <button
                key={item}
                type="button"
                role="menuitem"
                className={`menu-item ${menuIndex === index ? 'selected' : ''}`}
                onMouseEnter={() => onMenuChange(index)}
                onClick={() => onMenuAction(index)}
              >
                <span className="menu-arrow">{menuIndex === index ? <ChevronRight size={15} /> : <span />}</span>{item}
              </button>
            ))}
          </div>
          <p className="keyboard-note"><span className="keycap"><ArrowUp size={10} /></span><span className="keycap"><ArrowDown size={10} /></span> {content.intro.note}</p>
        </div>
        <div className="intro-vertical-rail" hidden aria-hidden="true">
          <span>{content.intro.archiveLabel}</span>
          <span>{content.intro.scrollHint}</span>
        </div>
      </div>
      <div className="intro-footer"><span>{content.identity.footer}</span><span className="line" /><span>{content.identity.role}</span></div>
    </motion.section>
  );
}

function ProfileScreen({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  return (
    <motion.section className="page-screen profile-screen" {...(prefersReducedMotion ? {} : pageTransition)} aria-label="Profile">
      <div className="profile-layout">
        <div className="profile-portrait-column">
          <div className="page-heading profile-heading">
            <div><p className="profile-hello">{content.profile.hello}</p><h1 className="profile-name"><span>PORTFOLIO</span><span></span></h1></div>
          </div>
          <div className="profile-portrait-glow" aria-hidden="true" />
          <div className="spark spark-a" /><div className="spark spark-b" /><div className="spark spark-c" />
        </div>
        <div className="profile-details">
          <div className="about-block"><p className="label-line">{content.profile.aboutLabel} <span /></p><p className="body-copy">{content.identity.about}</p></div>
          <div className="skills-block"><p className="label-line">{content.profile.softwareLabel} <span /></p><div className="skill-list">{content.skills.map((skill) => <SkillChip key={skill.name} skill={skill} />)}</div></div>
          <div className="experience-block"><p className="label-line">{content.profile.experienceLabel} <span className="experience-badge">{content.profile.experienceBadge}</span></p><div className="experience-timeline">{content.profile.experience.map((item) => <ExperienceItem key={`${item.company}-${item.period}`} item={item} />)}</div></div>
          <div className="skill-tags-block"><p className="label-line">{content.profile.skillsLabel} <span /></p><div className="skill-tags">{content.profile.skills.map((skill) => <span key={skill} className="glass">{skill}</span>)}</div></div>
        </div>
      </div>
      <div className="page-footer"><span>{content.footer.profileLabel}</span><span className="line" /><span>{content.profile.footerNote}</span></div>
    </motion.section>
  );
}

function ExperienceItem({ item }: { item: ExperienceItem }) {
  return (
    <article className="experience-item">
      <span className="experience-dot" aria-hidden="true" />
      <div className="experience-logo" aria-hidden="true">
        {item.logo ? <img src={item.logo} alt="" /> : item.initials}
      </div>
      <div className="experience-content">
        <div className="experience-date-row"><span className="experience-date">{item.period}</span><span className="experience-duration glass">{item.duration}</span>{item.tag && <span className={`experience-tag glass ${item.tag === 'CURRENT' ? 'current' : ''}`}>{item.tag}</span>}</div>
        <h2>{item.role}</h2>
        <p>{item.company}{item.location && `, ${item.location}`}</p>
        {item.detail && <small>{item.detail}</small>}
      </div>
    </article>
  );
}

function SkillChip({ skill }: { skill: Skill }) {
  const [iconBroken, setIconBroken] = useState(false);
  const [showLabel, setShowLabel] = useState(false);
  return (
    <div className={`skill-chip-wrap ${showLabel ? 'label-visible' : ''}`}>
      <button type="button" className={`skill-chip glass ${iconBroken && skill.name === 'Photoshop' ? 'photoshop-fallback-tile' : ''}`} title={skill.name} aria-label={skill.name} aria-expanded={showLabel} onClick={() => setShowLabel((value) => !value)}>
        {iconBroken
          ? <span className="skill-fallback" style={{ background: skill.color }}>{skill.mark}</span>
          : <img src={skill.icon} alt={skill.name} loading="lazy" onError={() => setIconBroken(true)} />}
      </button>
      <small>{skill.name}</small>
    </div>
  );
}

function useIsLargeScreen() {
  const [isLarge, setIsLarge] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 640px)').matches);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 640px)');
    const update = () => setIsLarge(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return isLarge;
}

function ProjectScreen({ onSelect, prefersReducedMotion }: { onSelect: (item: LightboxItem, items: LightboxItem[]) => void; prefersReducedMotion: boolean }) {
  type MosaicWork = { id: string; type: 'reel' | 'video'; title: string; category: string; thumbnail: string; videoUrl: string; duration?: string };
  // Edit videos/thumbnails in `content.projects` above; this array mirrors them for the mosaic.
  const works: MosaicWork[] = content.projects.map((project) => ({
    id: project.id,
    type: project.category === 'reels' ? 'reel' as const : 'video' as const,
    title: project.title,
    category: `${project.category.toUpperCase()} · ${project.year}`,
    thumbnail: project.thumbnail,
    videoUrl: project.src,
    duration: 'duration' in project && typeof project.duration === 'string' ? project.duration : undefined,
  }));
  const reels = works.filter((work) => work.type === 'reel');
  const videos = works.filter((work) => work.type === 'video');
  const mosaicRows: MosaicWork[][] = [
    [videos[0], reels[0], reels[1]],
    [reels[2], videos[1], reels[3]],
    [reels[4], reels[5], reels[6], videos[2]],
  ].map((row) => row.filter((work): work is MosaicWork => Boolean(work)));

  const isLargeScreen = useIsLargeScreen();
  const [filter, setFilter] = useState<FilterValue>('all');
  const [showreelPlaying, setShowreelPlaying] = useState(true);
  const [showreelRatio, setShowreelRatio] = useState(16 / 9);
  const [showreelLandscape, setShowreelLandscape] = useState(true);
  const [visiblePhotoCount, setVisiblePhotoCount] = useState(12);
  const [hoverPreviewId, setHoverPreviewId] = useState<string | null>(null);
  const showreelPlayerRef = useRef<HTMLDivElement>(null);
  const showreelWasPlayingRef = useRef(false);
  const filteredProjects = useMemo(() => filter === 'all' ? content.projects : content.projects.filter((project) => project.category === filter), [filter]);
  const singleColumnProjects = filteredProjects.filter((project) => project.category === 'reels' || String(project.orientation) === 'square');
  const lastSingleProjectId = singleColumnProjects.length % 2 === 1 ? singleColumnProjects[singleColumnProjects.length - 1]?.id : undefined;
  const allItems: LightboxItem[] = [...content.projects, ...collagePhotos];
  const currentCount = filter === 'photo' ? individualPhotos.length : filteredProjects.length;

  useEffect(() => {
    setVisiblePhotoCount(12);
  }, [filter]);

  const handleShowreelRatio = (ratio: number) => {
    setShowreelRatio(ratio);
    setShowreelLandscape(ratio >= 1.2);
  };

  const handlePreviewStart = (id: string) => {
    if (showreelPlaying) {
      showreelWasPlayingRef.current = true;
      setShowreelPlaying(false);
    }
    setHoverPreviewId(id);
  };

  const handlePreviewEnd = () => {
    setHoverPreviewId(null);
    if (!showreelWasPlayingRef.current) return;
    showreelWasPlayingRef.current = false;
    const bounds = showreelPlayerRef.current?.getBoundingClientRect();
    if (bounds && bounds.top < window.innerHeight && bounds.bottom > 0) setShowreelPlaying(true);
  };

  const handleLightboxOpen = () => {
    if (showreelPlaying) {
      showreelWasPlayingRef.current = true;
      setShowreelPlaying(false);
    }
  };

  const handleLightboxClose = () => {
    if (!showreelWasPlayingRef.current) return;
    showreelWasPlayingRef.current = false;
    const bounds = showreelPlayerRef.current?.getBoundingClientRect();
    if (bounds && bounds.top < window.innerHeight && bounds.bottom > 0) setShowreelPlaying(true);
  };

  useEffect(() => {
    window.addEventListener('portfolio-lightbox-open', handleLightboxOpen);
    window.addEventListener('portfolio-lightbox-close', handleLightboxClose);
    return () => {
      window.removeEventListener('portfolio-lightbox-open', handleLightboxOpen);
      window.removeEventListener('portfolio-lightbox-close', handleLightboxClose);
    };
  });

  const selectProject = (project: Project) => onSelect(project, filter === 'all' ? allItems : filteredProjects);
  const selectPhoto = (photo: PhotoAsset) => onSelect(photo, photography);

  return (
    <motion.section className="page-screen project-screen" {...(prefersReducedMotion ? {} : pageTransition)} aria-label="Projects">
      <div className="page-heading project-heading"><div><p className="section-kicker">{content.project.eyebrow}</p><h1 className="page-title">{content.project.title}</h1></div></div>
      <div className="showreel-wrap">
        <div className="showreel-copy"><span className="showreel-tag"><span className="live-dot" /> {content.project.showreelLabel}</span><p>{content.project.showreelFirstLine}<br /><em>{content.project.showreelSecondLine}</em></p><span className="showreel-time">{content.project.showreelTime}</span></div>
        <div className={`showreel-player ${showreelLandscape ? 'showreel-landscape' : 'showreel-portrait'}`} ref={showreelPlayerRef} style={{ '--ratio': String(showreelRatio) } as CSSProperties}><VideoPlayer project={showreelProject} autoPlay={showreelPlaying} muted showControls fit={showreelLandscape ? 'cover' : 'cover'} preload="metadata" reportRatio={handleShowreelRatio} /><button type="button" className="showreel-play glass" aria-label={showreelPlaying ? 'Pause showreel' : 'Play showreel'} onClick={() => setShowreelPlaying((value) => !value)}>{showreelPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}</button><span className="showreel-serial">{content.project.showreelSerial}</span></div>
      </div>
      <div className="project-toolbar"><div className="filter-list" role="tablist" aria-label="Filter projects">{content.project.filters.map((item) => <button key={item} role="tab" aria-selected={filter === item} type="button" className={`filter-chip glass ${filter === item ? 'active' : ''}`} onClick={() => setFilter(item)}>{item.toUpperCase()}</button>)}</div><span className="project-count">{filter === 'all' ? `${String(works.length).padStart(2, '0')} WORKS / ${content.intro.year || '2025'}` : `${String(currentCount).padStart(2, '0')} works / ${content.intro.year}`}</span></div>
      {filter === 'photo' ? (
        <PhotographyGallery photos={individualPhotos} collages={collagePhotos} visibleCount={visiblePhotoCount} onLoadMore={() => setVisiblePhotoCount((count) => count + 12)} onSelect={selectPhoto} />
      ) : isLargeScreen && filter === 'all' ? (
        <div className="mosaic">
          {mosaicRows.map((row, rowIndex) => (
            <div className="mosaic-row" key={`mosaic-row-${rowIndex}`}>
              {row.map((work, index) => {
                const project = content.projects.find((entry) => entry.id === work.id);
                if (!project) return null;
                return <ProjectCard key={work.id} project={project} index={index} spanLastSingle={false} onSelect={selectProject} className={`mosaic-tile ${work.type}-tile`} previewing={hoverPreviewId === work.id} onPreviewStart={() => handlePreviewStart(work.id)} onPreviewEnd={handlePreviewEnd} />;
              })}
            </div>
          ))}
        </div>
      ) : (
        <div className={`project-grid ${filter === 'reels' ? 'grid-reels' : ''} ${filter === 'video' ? 'grid-video' : ''}`}>
          {filteredProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} spanLastSingle={project.id === lastSingleProjectId} onSelect={selectProject} previewing={hoverPreviewId === project.id} onPreviewStart={() => handlePreviewStart(project.id)} onPreviewEnd={handlePreviewEnd} />)}
          {filter === 'all' && collagePhotos.map((photo) => <PhotoCollageCard key={photo.id} photo={photo} variant="all" onSelect={selectPhoto} />)}
          {filter === 'all' && <ViewAllPhotosCard count={individualPhotos.length} onClick={() => setFilter('photo')} />}
        </div>
      )}
      <div className="page-footer"><span>{content.footer.projectLabel}</span><span className="line" /><span>{content.project.footerNote}</span></div>
    </motion.section>
  );
}

function ProjectCard({ project, index, spanLastSingle, onSelect, className = '', previewing = false, onPreviewStart, onPreviewEnd }: { project: Project; index: number; spanLastSingle: boolean; onSelect: (project: Project) => void; className?: string; previewing?: boolean; onPreviewStart?: () => void; onPreviewEnd?: () => void }) {
  const previewRef = useRef<HTMLVideoElement | null>(null);
  const hoverTimerRef = useRef<number | undefined>(undefined);
  const [previewReady, setPreviewReady] = useState(false);
  const canHover = typeof window !== 'undefined'
    && window.matchMedia('(hover: hover) and (pointer: fine)').matches
    && !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

  const clearHoverTimer = () => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = undefined;
  };

  const armPreview = () => {
    if (!canHover || previewing) return;
    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => onPreviewStart?.(), 150);
  };

  const disarmPreview = () => {
    clearHoverTimer();
    if (!previewing) return;
    const video = previewRef.current;
    if (video) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
    setPreviewReady(false);
    onPreviewEnd?.();
  };

  useEffect(() => disarmPreview, []); // eslint-disable-line react-hooks/exhaustive-deps

  const startPreview = (video: HTMLVideoElement | null) => {
    if (!video || !previewing || previewReady) return;
    video.muted = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    void video.play().catch(() => undefined);
  };

  return (
    <motion.button
      type="button"
      className={`project-card card-${project.orientation} card-${project.category} ${spanLastSingle ? 'card-last-single' : ''} ${className} ${previewing ? 'is-previewing' : ''}`}
      onClick={() => { disarmPreview(); onSelect(project); }}
      onMouseEnter={armPreview}
      onMouseLeave={disarmPreview}
      onFocus={armPreview}
      onBlur={disarmPreview}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <SafeImage src={project.thumbnail} alt={project.alt} loading="lazy" />
      {previewing && canHover && (
        <video
          ref={(element) => { previewRef.current = element; startPreview(element); }}
          src={project.src}
          muted
          loop
          playsInline
          preload="auto"
          onPlaying={() => setPreviewReady(true)}
          className={`card-preview ${previewReady ? 'card-preview-visible' : ''}`}
        />
      )}
      {project.duration && <span className="duration-badge glass">{project.duration}</span>}
      <div className="card-overlay"><div className="card-label glass"><span className="card-category">{project.category.toUpperCase()} · {project.year}</span><h2>{project.title}</h2></div>{project.type === 'video' && <span className={`play-mark glass ${project.category === 'video' ? 'play-mark-centered' : ''}`}><Play size={14} fill="currentColor" /></span>}</div>
    </motion.button>
  );
}

function ContactScreen() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Project enquiry from ${String(form.get('name') ?? '')}`);
    const body = encodeURIComponent(`Name: ${String(form.get('name') ?? '')}\nEmail: ${String(form.get('email') ?? '')}\n\n${String(form.get('message') ?? '')}`);
    window.location.href = `mailto:${content.identity.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <motion.section className="page-screen contact-screen" {...pageTransition} aria-label="Contact">
      <div className="contact-layout">
        <div className="contact-person"><div className="contact-heading-block"><p className="section-kicker">{content.contact.eyebrow}</p><h1 className="page-title">{content.contact.title}</h1></div><div className="contact-photo-wrap"><div className="contact-ring" /><img src={content.identity.contactPhoto} alt="Vedansh Jethwa" loading="lazy" decoding="async" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} /></div><h2>{content.identity.name}</h2><p>{content.identity.contactSubtitle}</p><div className="social-list">{socialLinks.map((social) => (
          <a key={social.platform} className="social-row glass" href={social.href} target="_blank" rel="noopener noreferrer">
            <span className="social-mark"><SocialIcon platform={social.platform} /></span>
            <span className="social-copy"><b>{social.name}</b></span>
            <ExternalLink size={16} className="social-arrow" />
          </a>
        ))}</div></div>
        <div className="contact-right"><div className="thank-you"><span>THANK</span><span>YOU</span><i className="thank-year">{content.intro.year}</i></div><p className="contact-note">{content.contact.message}</p><form className="contact-form" onSubmit={handleSubmit}><div className="form-row"><label><span>Name</span><input className="glass" required name="name" placeholder="Your name" /></label><label><span>Email</span><input className="glass" required type="email" name="email" placeholder="you@email.com" /></label></div><label><span>Message</span><textarea className="glass" required name="message" rows={2} placeholder="Tell me a little about the project..." /></label><button type="submit" className="submit-button">{sent ? 'Message ready' : 'Open email'} <Send size={15} /></button></form></div>
      </div>
      <div className="page-footer"><span>{content.footer.contactLabel}</span><span className="line" /><span>{content.contact.footerNote}</span></div>
    </motion.section>
  );
}

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  if (platform === 'instagram') return <FaInstagram size={18} />;
  if (platform === 'x') return <FaXTwitter size={18} />;
  if (platform === 'whatsapp') return <FaWhatsapp size={18} style={{ color: '#25D366' }} />;
  return <FaDiscord size={18} />;
}

export default App;
