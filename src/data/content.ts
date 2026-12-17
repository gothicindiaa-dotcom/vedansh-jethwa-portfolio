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
    bio: 'Hi, I am Vedansh. Video editing is not just my job, it is my passion. I have been editing videos for 2 years, and I absolutely love shooting them too. My work starts with a conversation: I first understand what the client needs, then create videos in a trending style that fits their brand and audience. Every brand and every person has a story worth telling, and I love bringing it to life on screen.',
    about: "I have worked across 20+ categories in video editing, from doctors and politicians to cafe promotions, real estate AI videos, documentary-style motion graphics, podcast intros, news content, office reels and song motion graphics. On every project, I talk directly with the client to understand their needs, then create reels and videos that follow current trends. From shoot to final edit, I handle the entire process myself.",
    meNight: '/images/me-night.png',
    workspaceHero: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1797493748/Vintage_Chrome_TV_with_Folk_Art_Screen.png',
    contactPhoto: '/images/me-lifestyle.jpg',
    portraitAlt: 'Vedansh Jethwa',
    footer: '© 2025 Vedansh Jethwa',
    topbarLabel: 'VISUAL STORYTELLER · JETHWA',
  },
  intro: {
    year: '',
    label: 'Biography',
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
    hello: 'PORTFOLIO',
    aboutLabel: 'ABOUT ME',
    softwareLabel: 'SOFTWARE SKILLS',
    experienceLabel: 'EXPERIENCE',
    experienceBadge: '2 YEARS',
    skillsLabel: 'SKILLS',
    footerNote: 'Stories built for the scroll.',
    skills: ['Video Editing', 'Social Media Handling', 'Videography', 'Photography'],
    experience: [
      { role: 'Video Editor', company: 'BN Samachar', location: '', period: 'Jun 2026 – Dec 2026', duration: '6 MONTHS', tag: 'CURRENT', detail: '', initials: 'BN' },
      { role: 'Video Editor + Content Creator', company: 'Venzo', location: '', period: 'Nov 2025 – May 2026', duration: '6 MONTHS', detail: 'Reels and shoot content, from idea to final edit.', initials: 'V' },
      { role: 'Video Editor + Videographer', company: 'Ananta Shri', location: '', period: 'Aug 2025 – Dec 2025', duration: '5 MONTHS', detail: 'Reels and shoot content with doctors.', initials: 'AS' },
      { role: 'Video Editor', company: 'Freelance', location: '', period: 'Jun 2025 – Sep 2025', duration: '4 MONTHS', tag: 'FREELANCE', detail: 'Trendy Instagram reels as per client needs and current trends.', initials: 'FR' },
      { role: 'Social Media Manager', company: 'Ambrosia Botanical', location: 'Delhi', period: 'May 2025 – Jul 2025', duration: '3 MONTHS', detail: 'Handled 3 social media accounts, reels and shoots.', initials: 'AB' },
      { role: 'YouTube Video Editor', company: 'Adops Network', location: 'Delhi', period: 'Feb 2025 – Apr 2025', duration: '3 MONTHS', detail: "Created YouTube videos for the channel Adops Network .", initials: 'AN' },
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
    title: 'PROJECT 2025 - 2026',
    showreelFirstLine: 'PERSONAL INTRO ',
    showreelSecondLine: ' DUCTION VIDEO',
    showreelLabel: 'Overall video',
    showreelTime: '00:20 — 00:25',
    showreelSerial: 'VJ / 001',
    filters: ['all', 'reels', 'video', 'photo'] as const,
    footerNote: 'Click any frame to enter.',
  },
  showreel: {
    video: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797409377/vedansh_reel_sky_v7_varied.mp4',
    thumbnail: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1797423614/1.5_Years_of_Creative_Growth.png',
    title: 'SHOWREEL 2025',
  },
  footer: {
    projectLabel: '02 — PROJECTS',
    profileLabel: '01 — PROFILE',
    contactLabel: '03 — CONTACT',
  },

  projects: [
    {
      id: 'reels',
      title: 'Cafe promotional video',
      category: 'reels',
      type: 'video',
      source: 'local',
      src: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797320914/Untitled_design_1.mp4',
      thumbnail: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1797403792/IMG_9994.jpg',
      alt: 'Creator adjusting a phone on a tripod while recording a reel',
      client: 'Bench deli',
      orientation: 'portrait',
      year: '2025',
      description: 'Short promotional reel for Bench Deli cafe, showcasing the food, ambience and vibe in a social-first format.',
    },
    {
      id: 'freelance',
      title: 'Song motion graphics',
      category: 'reels',
      type: 'video',
      source: 'local',
      src: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797320911/Untitled_design_2.mp4',
      thumbnail: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1797403791/IMG_9995.jpg',
      alt: 'Creator filming content in a trendy studio with neon lights',
      client: 'Portfolio',
      orientation: 'portrait',
      year: '2025',
      description: 'Motion graphics reel with animated typography and visuals synced to the beat of a song',
    },
    {
      id: 'Real Estate ai video',
      title: 'Real Estate ai video',
      category: 'video',
      type: 'video',
      source: 'local',
      src: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797344582/IMG_9975.mov',
      thumbnail: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1797403790/IMG_9989.jpg',
      alt: 'Film crew capturing culinary content in a modern kitchen',
      client: 'AI VIDEO',
      orientation: 'landscape',
      year: '2025',
      description: 'AI-generated real estate video presenting a property with cinematic visuals and smooth transitions.',
    },
    {
      id: 'Delhi Vidhan Sabha History',
      title: 'Delhi Vidhan Sabha History',
      category: 'video',
      type: 'video',
      source: 'local',
      src: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797355670/IMG_9977.mov',
      thumbnail: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1797403790/IMG_9983.jpg',
      alt: 'Camera crew filming a YouTube episode ',
      client: 'Vidhansabha',
      orientation: 'landscape',
      year: '2025',
      description: 'Documentary-style motion graphics video on the history of the Delhi Vidhan Sabha, with archival photos, typewriter text and map animations.',
    },
    {
      id: 'Adops Network',
      title: 'Podcast Intro Video',
      category: 'video',
      type: 'video',
      source: 'url',
      src: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797320914/Untitled_design_3.mp4',
      thumbnail: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1797403790/IMG_9993.jpg',
      alt: 'Behind-the-scenes shoot with lighting and camera setup',
      client: 'Adops Network',
      orientation: 'landscape',
      year: '2026',
      description: 'Podcast intro video for Adops Network, edited with titles, graphics and a social-first look',
    },
    // PLACEHOLDER: replace video and thumbnail with my own (5 reels below)
    {
      id: 'REEL',
      title: 'Office edit',
      category: 'reels',
      type: 'video',
      source: 'local',
      src: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797320904/Untitled_design.mp4',
      thumbnail: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1797403792/IMG_9997.jpg',
      alt: 'Placeholder reel thumbnail — camera setup on set',
      client: 'Androsia',
      orientation: 'portrait',
      year: '2025',
      description: 'Reel showcasing the Androsia office and team culture, edited with quick cuts and captions',
    },
    {
      id: 'reel-placeholder-2',
      title: 'Information video',
      category: 'reels',
      type: 'video',
      source: 'local',
      src: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797343914/IMG_9972.mov',
      thumbnail: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1797404437/Screenshot_138.png',
      alt: 'Placeholder reel thumbnail — concert filming with vibrant lights',
      client: 'Portfolio',
      orientation: 'portrait',
      year: '2026',
      description: 'Informational short-form video explaining a topic clearly with captions and on-screen graphics.',
    },
    {
      id: 'IPS officer',
      title: 'Event Coverage',
      category: 'reels',
      type: 'video',
      source: 'local',
      src: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797344536/IMG_9964.mov',
      thumbnail: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1797403791/IMG_9986.jpg',
      alt: 'Placeholder reel thumbnail — couple filmed in a cozy studio',
      client: 'IPS officer',
      orientation: 'portrait',
      year: '2025',
      description: 'Event coverage shoot and edit for an IPS officer, delivered as a short reel.',
    },
    {
      id: 'BN Samachar',
      title: 'News Documentary',
      category: 'reels',
      type: 'video',
      source: 'local',
      src: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797356123/IMG_6324.mp4',
      thumbnail: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1797403791/IMG_9991.jpg',
      alt: 'Placeholder reel thumbnail — videographer filming an event',
      client: 'BN Samachar',
      orientation: 'portrait',
      year: '2026',
      description: 'Video editing and social-first news content for BN Samachar.',
    },
    {
      id: 'Wash4you',
      title: 'Motion Graphics',
      category: 'reels',
      type: 'video',
      source: 'local',
      src: 'https://res.cloudinary.com/lpjkcycy/video/upload/v1797356142/IMG_9508.mp4',
      thumbnail: 'https://res.cloudinary.com/lpjkcycy/image/upload/v1797403790/IMG_9990.jpg',
      alt: 'Placeholder reel thumbnail — creator with a gimbal at a night event',
      client: 'Wash4you',
      orientation: 'portrait',
      year: '2026',
      description: 'Motion graphics reel promoting Wash4you services.',
    },
  ] satisfies Project[],
  social: [
    { platform: 'instagram', name: 'Instagram', handle: '@rukute.111', url: 'https://www.instagram.com/rukute.111/' },
    { platform: 'x', name: 'X', handle: '@vedansh574', url: 'https://x.com/vedansh574' },
    { platform: 'discord', name: 'Discord', handle: 'Join my Discord server', url: 'https://discord.gg/wvVwnppK' },
    { platform: 'whatsapp', name: 'WhatsApp', handle: 'Chat on WhatsApp', url: 'https://wa.me/message/BUTFJRRCJNF6N1' },
  ] satisfies SocialProfile[],
  contact: {
    eyebrow: 'DM FOR EDITING ',
    title: 'CONTACT ME',
    message: "Have a story in mind? Let's make your next reel stand out.",
    footerNote: 'Vedanshjethwa03@gmail.com',
  },
};
