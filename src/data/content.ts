/*
  ADD A NEW VIDEO IN 3 STEPS:
  1. Add a project object below with type: "video" and the right source kind.
  2. Add its playable URL in src and a thumbnail URL.
  3. Pick an orientation, then it will appear in the project grid and lightbox.
*/

export type Screen = 'intro' | 'profile' | 'project' | 'contact';
export type MediaType = 'image' | 'video';
export type MediaSource = 'local' | 'youtube' | 'vimeo' | 'url';
export type Orientation = 'landscape' | 'portrait' | 'square';
export type ProjectCategory = 'reels' | 'video' | 'photo';

export interface Skill {
  name: string;
  icon: string;
  mark: string;
  color: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  duration: string;
  tag?: string;
  detail: string;
  logo?: string;
  initials: string;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  type: MediaType;
  source?: MediaSource;
  src: string;
  thumbnail: string;
  alt: string;
  client: string;
  link?: string;
  orientation: Orientation;
  year: string;
  description: string;
  duration?: string;
}

export type SocialPlatform = 'instagram' | 'x' | 'discord' | 'whatsapp';

export interface SocialProfile {
  platform: SocialPlatform;
  name: string;
  handle: string;
  url: string;
}

export const content = {
  seo: {
    title: 'Vedansh Jethwa — vedansh 2025',
    description: 'Vedansh Jethwa — social media content creator and video editor in New Delhi, India.',
  },
  identity: {
    initials: 'VJ',
    name: 'Vedansh Jethwa',
    firstName: 'Vedansh',
    role: 'Social Media Content Creator & Video Editor',
    descriptor: 'SOCIAL MEDIA CREATOR · NEW DELHI / IN',
    location: 'New Delhi, India',
    age: '',
    contactSubtitle: 'VIDEO EDITOR / CONTENT CREATOR',
    email: 'Vedanshjethwa03@gmail.com',
    bio: ' a social media content creator and video editor with hands-on experience in Instagram and YouTube management. I create trendy reels, video shoots and visually appealing content, with a strong understanding of social media trends and audience engagement.',
    about: "Hi, I'm Vedansh. I'm a social media content creator and video editor with hands-on experience in Instagram and YouTube management. I create trendy reels, video shoots and visually appealing content, with a strong understanding of social media trends and audience engagement.",
    meNight: '/images/me-night.png',
    workspaceHero: '/images/workspace-hero-v2.png',
    contactPhoto: '/images/me-lifestyle.jpg',
    portraitAlt: 'Vedansh Jethwa',
    footer: '© 2025 Vedansh Jethwa',
    topbarLabel: 'VISUAL STORYTELLER · JETHWA',
  },
  intro: {
    year: '',
    label: 'ABOUT ME',
    kicker: 'HELLO, I AM ',
    menu: ['Experience', 'Project', 'Contact'],
    note: 'Press ↑ ↓ to navigate · Enter to select',
    title: 'VEDANSH',
    archiveLabel: 'INDEPENDENT VISUAL ARCHIVE',
    scrollHint: 'visual artist',
  },
  navigation: [
    { id: 'profile' as Screen, label: 'Experience', mobileLabel: 'Profil', number: '' },
    { id: 'project' as Screen, label: 'Project', mobileLabel: 'Project', number: '' },
    { id: 'contact' as Screen, label: 'Contact', mobileLabel: 'Contact', number: '' },
  ],
  profile: {
    hello: 'HELLO, I AM',
    aboutLabel: 'ABOUT ME',
    softwareLabel: 'SOFTWARE SKILLS',
    experienceLabel: 'EXPERIENCE',
    experienceBadge: '2 YEARS',
    skillsLabel: 'SKILLS',
    footerNote: 'Stories built for the scroll.',
    skills: ['Video Editing', 'Social Media Handling', 'Videography', 'Photography'],
    experience: [
      { role: 'Video Editor', company: 'BN Samachar', location: '', period: 'Jun 2026 – Dec 2026', duration: '7 MONTHS', tag: 'CURRENT', detail: '', initials: 'BN' },
      { role: 'Video Editor + Content Creator', company: 'Venzo', location: '', period: 'Nov 2025 – May 2026', duration: '7 MONTHS', detail: 'Reels and shoot content, from idea to final edit.', initials: 'V' },
      { role: 'Video Editor + Videographer (Internship)', company: 'Ananta Shri', location: '', period: 'Aug 2025 – Dec 2025', duration: '5 MONTHS', tag: 'INTERNSHIP', detail: 'Reels and shoot content with doctors.', initials: 'AS' },
      { role: 'Video Editor', company: 'Freelance', location: '', period: 'Jun 2025 – Sep 2025', duration: '4 MONTHS', tag: 'FREELANCE', detail: 'Trendy Instagram reels as per client needs and current trends.', initials: 'FR' },
      { role: 'Social Media Manager', company: 'Ambrosia Botanical', location: 'Delhi', period: 'May 2025 – Jul 2025', duration: '3 MONTHS', detail: 'Handled 3 social media accounts, reels and shoots.', initials: 'AB' },
      { role: 'YouTube Video Editor', company: 'Adops Network', location: 'Delhi', period: 'Feb 2025 – Apr 2025', duration: '3 MONTHS', detail: "Created YouTube videos for the channel 'Unspoken by Ananya and Meera'.", initials: 'AN' },
    ] satisfies ExperienceItem[],
  },
  skills: [
    { name: 'CapCut', icon: '/images/logos/capcut.png', mark: 'CC', color: '#000000' },
    { name: 'VN', icon: '/images/logos/vn.png', mark: 'VN', color: '#00c8c8' },
    { name: 'Filmora', icon: '/images/icons/image.png', mark: 'WF', color: '#111111' },
    { name: 'Canva', icon: '/images/logos/canva.png', mark: 'CA', color: '#00c4cc' },
    { name: 'Photoshop', icon: '/images/icons/photoshop.png', mark: 'Ps', color: '#001e36' },
    { name: 'Alight Motion', icon: '/images/logos/alight-motion.png', mark: 'AM', color: '#101010' },
  ] satisfies Skill[],
  project: {
    eyebrow: 'Selected work / 2025',
    title: 'RECAP PROJECT 2025',
    showreelFirstLine: 'EVERY FRAME',
    showreelSecondLine: 'HAS A PULSE.',
    showreelLabel: 'Featured showreel',
    showreelTime: '01:24 — 02:25',
    showreelSerial: 'VJ / 001',
    filters: ['all', 'reels', 'video', 'photo'] as const,
    footerNote: 'Click any frame to enter.',
  },
  showreel: {
    video: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797320904/Untitled_design.mp4',
    thumbnail: 'https://images.pexels.com/photos/7676480/pexels-photo-7676480.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    title: 'SHOWREEL 2025',
  },
  footer: {
    projectLabel: '02 — PROJECTS',
    profileLabel: '01 — PROFILE',
    contactLabel: '03 — CONTACT',
  },
  // To add a video: 1) upload it to Cloudinary, 2) paste the .mp4 link in video and the .jpg link in thumbnail, 3) set category to 'reels' (portrait) or 'video' (landscape).
  projects: [
    {
      id: 'venzo-reels',
      title: 'Venzo Reels',
      category: 'reels',
      type: 'video',
      source: 'local',
      src: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797320904/Untitled_design.mp4',
      thumbnail: 'https://images.pexels.com/photos/7676480/pexels-photo-7676480.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'Creator filming vertical content on a phone in a neon studio',
      client: 'Venzo',
      orientation: 'portrait',
      year: '2025',
      description: 'Reels and shoot content, from idea to final edit.',
    },
    {
      id: 'ananta-shri-reels',
      title: 'Ananta Shri Reels',
      category: 'reels',
      type: 'video',
      source: 'local',
      src: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797320914/Untitled_design_1.mp4',
      thumbnail: 'https://images.pexels.com/photos/7676435/pexels-photo-7676435.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'Creator adjusting a phone on a tripod while recording a reel',
      client: 'Ananta Shri',
      orientation: 'portrait',
      year: '2025',
      description: 'Reels and doctor-focused shoot content for Ananth Shri.',
    },
    {
      id: 'freelance-reels',
      title: 'Freelance Reels',
      category: 'reels',
      type: 'video',
      source: 'local',
      src: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797320911/Untitled_design_2.mp4',
      thumbnail: 'https://images.pexels.com/photos/7676399/pexels-photo-7676399.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'Creator filming content in a trendy studio with neon lights',
      client: 'Freelance',
      orientation: 'portrait',
      year: '2025',
      description: 'Trendy Instagram reels as per client needs and current trends.',
    },
    {
      id: 'ambrosia-botanical',
      title: 'Ambrosia Botanical',
      category: 'video',
      type: 'video',
      source: 'local',
      src: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797320914/Untitled_design_3.mp4',
      thumbnail: 'https://images.pexels.com/photos/10563275/pexels-photo-10563275.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'Film crew capturing culinary content in a modern kitchen',
      client: 'Ambrosia Botanical',
      orientation: 'landscape',
      year: '2025',
      description: 'Social media handling, reels, and shoot work across three accounts.',
    },
    {
      id: 'adops-unspoken',
      title: 'Adops Unspoken',
      category: 'video',
      type: 'video',
      source: 'local',
      src: '/videos/unspoken-youtube.mp4',
      thumbnail: 'https://images.pexels.com/photos/8799984/pexels-photo-8799984.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'Camera crew filming a YouTube episode indoors',
      client: 'Unspoken by Ananya & Meera',
      orientation: 'landscape',
      year: '2025',
      description: 'YouTube videos created for Unspoken by Ananya and Meera.',
    },
    {
      id: 'bn-samachar',
      title: 'BN Samachar',
      category: 'video',
      type: 'video',
      source: 'url',
      src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      thumbnail: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1797318590/Screenshot_128.png',
      alt: 'Behind-the-scenes shoot with lighting and camera setup',
      client: 'BN Samachar',
      orientation: 'landscape',
      year: '2026',
      description: 'Video editing and social-first news content for BN Samachar.',
    },
    // PLACEHOLDER: replace video and thumbnail with my own
    {
      id: 'product-reel',
      title: 'Product Reel',
      category: 'reels',
      type: 'video',
      source: 'url',
      src: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797320904/Untitled_design.mp4',
      thumbnail: 'https://images.pexels.com/photos/8799978/pexels-photo-8799978.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'Professional camera setup ready to film a product reel',
      client: 'Portfolio',
      orientation: 'portrait',
      year: '2025',
      description: 'Vertical product-focused social content.',
    },
    {
      id: 'event-highlights',
      title: 'Event Highlights',
      category: 'reels',
      type: 'video',
      source: 'url',
      src: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797320904/Untitled_design.mp4',
      thumbnail: 'https://images.pexels.com/photos/10206907/pexels-photo-10206907.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'Videographer recording a vibrant indoor event',
      client: 'Portfolio',
      orientation: 'portrait',
      year: '2025',
      description: 'Vertical event-focused social content.',
    },
    {
      id: 'behind-the-scenes-reel',
      title: 'Behind The Scenes Reel',
      category: 'reels',
      type: 'video',
      source: 'url',
      src: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797320904/Untitled_design.mp4',
      thumbnail: 'https://images.pexels.com/photos/11267079/pexels-photo-11267079.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'Camera operator filming a live performance behind the scenes',
      client: 'Portfolio',
      orientation: 'portrait',
      year: '2025',
      description: 'Vertical behind-the-scenes social content.',
    },
    {
      id: 'trending-reel',
      title: 'Trending Reel',
      category: 'reels',
      type: 'video',
      source: 'url',
      src: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797320904/Untitled_design.mp4',
      thumbnail: 'https://images.pexels.com/photos/8368354/pexels-photo-8368354.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'Smartphone recording energetic dancers for a trending reel',
      client: 'Portfolio',
      orientation: 'portrait',
      year: '2025',
      description: 'Vertical trend-focused social content.',
    },
  ] satisfies Project[],
  social: [
    { platform: 'instagram', name: 'Instagram', handle: '@rukute.111', url: 'https://www.instagram.com/rukute.111/' },
    { platform: 'x', name: 'X', handle: '@vedansh574', url: 'https://x.com/vedansh574' },
    { platform: 'discord', name: 'Discord', handle: 'Join my Discord server', url: 'https://discord.gg/wvVwnppK' },
    { platform: 'whatsapp', name: 'WhatsApp', handle: 'Chat on WhatsApp', url: 'https://wa.me/message/BUTFJRRCJNF6N1' },
  ] satisfies SocialProfile[],
  contact: {
    eyebrow: 'Open for collaborations',
    title: 'CONTACT ME',
    message: "Have a story in mind? Let's make your next reel stand out.",
    footerNote: 'Vedanshjethwa03@gmail.com',
  },
};
