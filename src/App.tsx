import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowDown,
  ArrowUp,
  Check,
  ChevronRight,
  ExternalLink,
  GalleryHorizontalEnd,
  Layers,
  Mail,
  Music,
  Pause,
  Play,
  Send,
  Sparkles,
  UserRound,
  Volume2,
  X,
} from 'lucide-react';
import { FaDiscord, FaInstagram, FaXTwitter } from 'react-icons/fa6';
import { type FormEvent, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode, useCallback, useEffect, useMemo, useState } from 'react';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { ModalPortal } from '@/components/ModalPortal';
import { SafeImage } from '@/components/SafeImage';
import { VideoLightbox } from '@/components/VideoLightbox';
import { VideoPlayer } from '@/components/VideoPlayer';
import { PhotographyGallery, PhotoCollageCard, ViewAllPhotosCard } from '@/components/PhotographyGallery';
import { collagePhotos, individualPhotos, photography, type PhotoAsset } from '@/data/photos';
import { content, type ExperienceItem, type Project, type ProjectCategory, type Screen, type Skill } from '@/data/content';

type FilterValue = 'all' | ProjectCategory;
import { useSettings, type Settings } from '@/context/SettingsContext';
import { pauseMusic, playSound, setMusicVolume, setSoundEnabled, startMusic, stopMusic, unlockAudio } from '@/lib/audio';

type LightboxItem = Project | PhotoAsset;

const pageTransition = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.4, ease: 'easeOut' as const },
};

function App() {
  const [screen, setScreen] = useState<Screen>('intro');
  const [menuIndex, setMenuIndex] = useState(0);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const { settings, update: updateSetting, reset: resetSettings } = useSettings();
  const [selectedProject, setSelectedProject] = useState<LightboxItem | null>(null);
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>(content.projects);
  const prefersReducedMotion = useReducedMotion();
  const motionEnabled = settings.animations && !prefersReducedMotion;

  useEffect(() => {
    document.title = content.seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', content.seo.description);
  }, []);

  useEffect(() => {
    setSoundEnabled(settings.sound);
    if (!settings.sound) return;
    const unlock = () => unlockAudio();
    window.addEventListener('pointerdown', unlock, { once: true, passive: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [settings.sound]);

  useEffect(() => {
    if (settings.music) startMusic(settings.musicVolume);
    else stopMusic();
  }, [settings.music, settings.musicVolume]);

  useEffect(() => {
    if (!settings.music) return;
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') pauseMusic();
      else startMusic(settings.musicVolume);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [settings.music, settings.musicVolume]);

  const playClick = useCallback(() => {
    playSound('select');
  }, []);

  const handleMenuAction = useCallback((index: number) => {
    playClick();
    if (index === 0) setScreen('profile');
    if (index === 1) setOptionsOpen(true);
    if (index === 2) setScreen('contact');
  }, [playClick]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
        setOptionsOpen(false);
      }
      if (screen !== 'intro' || optionsOpen) return;
      if (event.key === 'ArrowDown') setMenuIndex((index) => (index + 1) % content.intro.menu.length);
      if (event.key === 'ArrowUp') setMenuIndex((index) => (index - 1 + content.intro.menu.length) % content.intro.menu.length);
      if (event.key === 'Enter') handleMenuAction(menuIndex);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuIndex, optionsOpen, screen, handleMenuAction]);

  const navigate = (nextScreen: Screen) => {
    playSound('select');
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
    <MotionConfig reducedMotion={settings.animations ? 'never' : 'always'}>
    <div className="app-shell" onPointerMove={handleGlassPointerMove}>
      {settings.particles && <div className="particle-field" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /></div>}
      <div className="noise" aria-hidden="true" />
      {settings.particles && <>
        <div className="ambient-glow ambient-glow-one" aria-hidden="true" />
        <div className="ambient-glow ambient-glow-two" aria-hidden="true" />
        <div className="ambient-glow ambient-glow-three" aria-hidden="true" />
      </>}
      <header className="topbar">
        <button type="button" className="monogram" aria-label="Return to intro" onClick={() => navigate('intro')}>
          {content.identity.initials}<span className="monogram-dot">.</span>
        </button>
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
        <div className="topbar-meta">
          <span className="status-dot" aria-hidden="true" />
        </div>
      </header>

      <main className="screen-stage">
        <AnimatePresence mode="wait">
          {screen === 'intro' && <IntroScreen key="intro" menuIndex={menuIndex} onMenuChange={setMenuIndex} onMenuAction={handleMenuAction} prefersReducedMotion={!motionEnabled} />}
          {screen === 'profile' && <ProfileScreen key="profile" prefersReducedMotion={!motionEnabled} />}
          {screen === 'project' && <ProjectScreen key="project" onSelect={(item, items) => { playSound('open'); setSelectedProject(item); setLightboxItems(items); }} prefersReducedMotion={!motionEnabled} autoplayEnabled={settings.showreelAutoplay} />}
          {screen === 'contact' && <ContactScreen key="contact" />}
        </AnimatePresence>
      </main>

      <ErrorBoundary>{optionsOpen && <OptionsModal onClose={() => setOptionsOpen(false)} />}</ErrorBoundary>
      <VideoLightbox item={selectedProject} items={lightboxItems} onClose={() => { playSound('close'); setSelectedProject(null); }} onChange={setSelectedProject} />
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
        <div className="intro-portrait-wrap">
          <div className="red-shape" aria-hidden="true" />
          <div className="portrait-cutout"><SafeImage src={content.identity.portrait} fallbackSrc={content.identity.portraitFallback} alt={content.identity.portraitAlt} /></div>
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
                onMouseEnter={() => { onMenuChange(index); playSound('tick'); }}
                onClick={() => onMenuAction(index)}
              >
                <span className="menu-arrow">{menuIndex === index ? <ChevronRight size={15} /> : <span />}</span>{item}
              </button>
            ))}
          </div>
          <p className="keyboard-note"><span className="keycap"><ArrowUp size={10} /></span><span className="keycap"><ArrowDown size={10} /></span> {content.intro.note}</p>
        </div>
      </div>
      <div className="intro-footer"><span>{content.identity.footer}</span><span className="line" /><span>{content.identity.role}</span></div>
    </motion.section>
  );
}

function ProfileScreen({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  return (
    <motion.section className="page-screen profile-screen" {...(prefersReducedMotion ? {} : pageTransition)} aria-label="Profile">
      <div className="page-heading profile-heading">
        <div><p className="profile-hello">{content.profile.hello}</p><h1 className="profile-name"><span>VEDANSH</span><span>JETHWA</span></h1></div>
      </div>
      <div className="profile-layout">
        <div className="profile-portrait-column">
          <div className="blue-aura" />
          <div className="profile-image-frame"><SafeImage src={content.identity.portrait} fallbackSrc={content.identity.portraitFallback} alt={content.identity.portraitAlt} /></div>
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

function ProjectScreen({ onSelect, prefersReducedMotion, autoplayEnabled }: { onSelect: (item: LightboxItem, items: LightboxItem[]) => void; prefersReducedMotion: boolean; autoplayEnabled: boolean }) {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [showreelPlaying, setShowreelPlaying] = useState(autoplayEnabled);
  const [visiblePhotoCount, setVisiblePhotoCount] = useState(12);
  const filteredProjects = useMemo(() => filter === 'all' ? content.projects : content.projects.filter((project) => project.category === filter), [filter]);
  const showreel = content.projects[0];
  const allItems: LightboxItem[] = [...content.projects, ...collagePhotos];
  const currentCount = filter === 'all' ? allItems.length : filter === 'photo' ? individualPhotos.length : filteredProjects.length;

  useEffect(() => {
    setVisiblePhotoCount(12);
  }, [filter]);

  const selectProject = (project: Project) => onSelect(project, filter === 'all' ? allItems : filteredProjects);
  const selectPhoto = (photo: PhotoAsset) => onSelect(photo, photography);

  return (
    <motion.section className="page-screen project-screen" {...(prefersReducedMotion ? {} : pageTransition)} aria-label="Projects">
      <div className="page-heading project-heading"><div><p className="section-kicker">{content.project.eyebrow}</p><h1 className="page-title">{content.project.title}</h1></div></div>
      <div className="showreel-wrap">
        <div className="showreel-copy"><span className="showreel-tag"><span className="live-dot" /> {content.project.showreelLabel}</span><p>{content.project.showreelFirstLine}<br /><em>{content.project.showreelSecondLine}</em></p><span className="showreel-time">{content.project.showreelTime}</span></div>
        <div className="showreel-player"><VideoPlayer project={showreel} autoPlay={showreelPlaying} muted showControls /><button type="button" className="showreel-play glass" aria-label={showreelPlaying ? 'Pause showreel' : 'Play showreel'} onClick={() => setShowreelPlaying((value) => !value)}>{showreelPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}</button><span className="showreel-serial">{content.project.showreelSerial}</span></div>
      </div>
      <div className="project-toolbar"><div className="filter-list" role="tablist" aria-label="Filter projects">{content.project.filters.map((item) => <button key={item} role="tab" aria-selected={filter === item} type="button" className={`filter-chip glass ${filter === item ? 'active' : ''}`} onClick={() => setFilter(item)}>{item.toUpperCase()}</button>)}</div><span className="project-count">{String(currentCount).padStart(2, '0')} works / {content.intro.year}</span></div>
      {filter === 'photo' ? (
        <PhotographyGallery photos={individualPhotos} collages={collagePhotos} visibleCount={visiblePhotoCount} onLoadMore={() => setVisiblePhotoCount((count) => count + 12)} onSelect={selectPhoto} />
      ) : (
        <div className="project-grid">
          {filteredProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onSelect={selectProject} />)}
          {filter === 'all' && collagePhotos.map((photo) => <PhotoCollageCard key={photo.id} photo={photo} variant="all" onSelect={selectPhoto} />)}
          {filter === 'all' && <ViewAllPhotosCard count={individualPhotos.length} onClick={() => setFilter('photo')} />}
        </div>
      )}
      <div className="page-footer"><span>{content.footer.projectLabel}</span><span className="line" /><span>{content.project.footerNote}</span></div>
    </motion.section>
  );
}

function ProjectCard({ project, index, onSelect }: { project: Project; index: number; onSelect: (project: Project) => void }) {
  return (
    <motion.button type="button" className={`project-card card-${project.orientation} card-${project.category}`} onClick={() => onSelect(project)} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.05 }}>
      <SafeImage src={project.thumbnail} alt={project.alt} loading="lazy" />
      {project.duration && <span className="duration-badge glass">{project.duration}</span>}
      <div className="card-overlay"><div className="card-label glass"><span className="card-category">{project.category.toUpperCase()} / {project.year}</span><h2>{project.title}</h2></div>{project.type === 'video' && <span className={`play-mark glass ${project.category === 'video' ? 'play-mark-centered' : ''}`}><Play size={14} fill="currentColor" /></span>}</div>
    </motion.button>
  );
}

function isPlaceholder(value: string) {
  return !value.trim() || value.includes('[');
}

function ContactScreen() {
  const [sent, setSent] = useState(false);
  const [copiedPlatform, setCopiedPlatform] = useState<string | null>(null);
  const socialItems = [
    { platform: 'instagram' as const, label: 'Instagram', ...content.social.instagram },
    { platform: 'x' as const, label: 'X', ...content.social.x },
    { platform: 'discord' as const, label: 'Discord', ...content.social.discord },
  ];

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
        <div className="contact-person"><div className="contact-heading-block"><p className="section-kicker">{content.contact.eyebrow}</p><h1 className="page-title">{content.contact.title}</h1></div><div className="contact-photo-wrap"><div className="contact-ring" /><SafeImage src={content.identity.contactPortrait} fallbackSrc={content.identity.contactPortraitFallback} alt={content.identity.portraitAlt} /></div><h2>{content.identity.name}</h2><p>{content.identity.contactSubtitle}</p><div className="social-list">{socialItems.map((social) => {
          const hasHandle = !isPlaceholder(social.handle);
          const hasUrl = !isPlaceholder(social.url) && /^https?:\/\//i.test(social.url.trim());
          const canCopy = social.platform === 'discord' && hasHandle && social.url.trim() === '';
          const showHandle = hasHandle && (hasUrl || canCopy);
          const rowClass = `social-row glass ${!hasHandle || (!hasUrl && !canCopy) ? 'social-row-disabled' : ''}`;
          const content = <><span className="social-mark"><SocialIcon platform={social.platform} /></span><span className="social-copy"><b>{social.label}</b>{showHandle && <small>{social.handle}</small>}{copiedPlatform === social.platform && <small className="copied-label">Copied!</small>}</span>{hasUrl && <ExternalLink size={16} className="social-arrow" />}</>;
          if (hasUrl) return <a key={social.platform} href={social.url} target="_blank" rel="noreferrer" className={rowClass}>{content}</a>;
          if (canCopy) return <button key={social.platform} type="button" className={rowClass} onClick={() => { if (!navigator.clipboard) return; void navigator.clipboard.writeText(social.handle).then(() => { setCopiedPlatform(social.platform); window.setTimeout(() => setCopiedPlatform(null), 2000); }); }}>{content}</button>;
          return <div key={social.platform} className={rowClass} aria-disabled="true">{content}</div>;
        })}</div></div>
        <div className="contact-right"><div className="thank-you"><span>THANK</span><span>YOU</span><i className="thank-year">{content.intro.year}</i></div><p className="contact-note">{content.contact.message}</p><form className="contact-form" onSubmit={handleSubmit}><div className="form-row"><label><span>Name</span><input className="glass" required name="name" placeholder="Your name" /></label><label><span>Email</span><input className="glass" required type="email" name="email" placeholder="you@email.com" /></label></div><label><span>Message</span><textarea className="glass" required name="message" rows={2} placeholder="Tell me a little about the project..." /></label><button type="submit" className="submit-button">{sent ? 'Message ready' : 'Open email'} <Send size={15} /></button></form></div>
      </div>
      <div className="page-footer"><span>{content.footer.contactLabel}</span><span className="line" /><span>{content.contact.footerNote}</span></div>
    </motion.section>
  );
}

function SocialIcon({ platform }: { platform: 'instagram' | 'x' | 'discord' }) {
  if (platform === 'instagram') return <FaInstagram size={18} />;
  if (platform === 'x') return <FaXTwitter size={18} />;
  return <FaDiscord size={18} />;
}

interface OptionsModalProps {
  onClose: () => void;
}

function OptionsModal({ onClose }: OptionsModalProps) {
  const { settings, update, reset } = useSettings();
  useEffect(() => {
    playSound('open');
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      playSound('close');
    };
  }, [onClose]);
  const handleListKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const rows = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('[data-option-row]'));
    const index = rows.indexOf(document.activeElement as HTMLElement);
    const nextIndex = event.key === 'ArrowDown' ? (index + 1) % rows.length : (index - 1 + rows.length) % rows.length;
    rows[nextIndex]?.focus();
  };
  const handleToggle = (key: keyof Settings, value: boolean) => {
    playSound(value ? 'toggle-on' : 'toggle-off');
    if ((key === 'sound' || key === 'music') && value && !unlockAudio()) {
      update(key, false);
      return;
    }
    update(key, value);
    if (key === 'sound' && value) playSound('toggle-on');
  };
  const handleReset = () => {
    if (settings.sound) playSound('select');
    stopMusic();
    reset();
  };
  return (
    <ModalPortal onClose={onClose} labelledBy="options-heading">
      <motion.div className="options-modal glass" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }} onClick={(event) => event.stopPropagation()} role="document" aria-label="Portfolio options">
        <div className="modal-heading"><h2 id="options-heading">OPTIONS</h2><button type="button" className="icon-button glass modal-close" aria-label="Close options" onClick={onClose}><X size={18} /></button></div>
        <div className="option-list" onKeyDown={handleListKeyDown}>
          <OptionToggle label="Background particles" helper="Floating sparks and glow orbs" icon={<Sparkles size={20} />} active={settings.particles} onToggle={(value) => handleToggle('particles', value)} />
          <OptionToggle label="Animations" helper="Page and tab transitions" icon={<Activity size={20} />} active={settings.animations} onToggle={(value) => handleToggle('animations', value)} />
          <OptionToggle label="Glass effect" helper="Blur and frosted panels" icon={<Layers size={20} />} active={settings.glass} onToggle={(value) => handleToggle('glass', value)} />
          <OptionToggle label="Sound effects" helper="Click and select sounds" icon={<Volume2 size={20} />} active={settings.sound} onToggle={(value) => handleToggle('sound', value)} />
          <OptionToggle label="Background music" helper="Ambient background music" icon={<Music size={20} />} active={settings.music} onToggle={(value) => handleToggle('music', value)} />
          {settings.music && (
            <div className="option-row option-row-plain music-volume-row" data-option-row tabIndex={0}>
              <label className="music-volume">
                <span>Music volume</span>
                <input type="range" min={0} max={100} value={settings.musicVolume} onChange={(event) => { setMusicVolume(Number(event.target.value)); update('musicVolume', Number(event.target.value)); }} />
              </label>
            </div>
          )}
          <OptionToggle label="Showreel autoplay" helper="Play the showreel automatically" icon={<Play size={20} />} active={settings.showreelAutoplay} onToggle={(value) => handleToggle('showreelAutoplay', value)} />
          <div className="option-row option-row-plain text-size-row" data-option-row tabIndex={0}>
            <span className="option-label">Text size</span>
            <div className="option-segments">
              {(['small', 'normal', 'large'] as const).map((size) => (
                <button key={size} type="button" className={`option-segment ${settings.textSize === size ? 'active' : ''}`} onClick={() => { playSound('select'); update('textSize', size); }}>{size.toUpperCase()}</button>
              ))}
            </div>
          </div>
        </div>
        <div className="modal-actions">
          <button type="button" className="chip glass modal-button reset-button" onClick={handleReset}>RESET</button>
          <button type="button" className="chip glass modal-button done" onClick={onClose}>DONE</button>
        </div>
      </motion.div>
    </ModalPortal>
  );
}

function OptionToggle({ label, helper, icon, active, onToggle }: { label: string; helper: string; icon: ReactNode; active: boolean; onToggle: (value: boolean) => void }) {
  return <button type="button" data-option-row className="option-row glass" onClick={() => onToggle(!active)} onKeyDown={(event) => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); onToggle(!active); } }}><span className="option-icon">{icon}</span><span className="option-copy"><span className="option-label">{label}</span><small className="option-helper">{helper}</small></span><span className={`toggle ${active ? 'active' : ''}`}><span /></span></button>;
}

export default App;
