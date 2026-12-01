export type ProjectCategory =
  | 'All'
  | 'Web Dev'
  | 'Brand Identity'
  | 'Full-Stack'
  | 'Print & Visual';

export type ShowcaseTrack = 'web' | 'graphics';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  label: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  year: string;
  showcase: ShowcaseTrack;
  category: Exclude<ProjectCategory, 'All'>;
  disciplines: string[];
  formatSpec: string;
  domainUrl?: string;
  summary: string;
  role: string;
  timeline: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  metrics: ProjectMetric[];
  image: string;
  imageAlt: string;
  imageCropClass?: string;
  gallery?: ProjectGalleryItem[];
}

export interface CapabilityItem {
  id: string;
  label: string;
  side: 'left' | 'right';
  accent: string;
  description: string;
  relatedCategory: ProjectCategory;
  targetSection: '#web-showcase' | '#graphics-showcase';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  rotationClass: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  project: string;
  location: string;
  date: string;
  initials: string;
  avatarBg: string;
}

export interface CareerEntry {
  id: string;
  role: string;
  company: string;
  periodStart: string;
  periodEnd: string;
  impact: string;
  highlights: string[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  period: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export type HighlightCategory = 'All' | 'Project' | 'Award' | 'Community';

export interface HighlightItem {
  id: string;
  category: Exclude<HighlightCategory, 'All'>;
  title: string;
  organization: string;
  period: string;
  summary: string;
  detail: string;
  tags: string[];
}

export interface PersonalProfile {
  name: string;
  title: string;
  phone: string;
  phoneHref: string;
  email: string;
  linkedinUrl: string;
  linkedinLabel: string;
  instagramUrl: string;
  instagramLabel: string;
  facebookUrl: string;
  facebookLabel: string;
  currentLocation: string;
  hometown: string;
  aboutBio: string;
  certifications: string[];
}

export const HERO_PORTRAIT_SRC = '/assets/aistudio/Sandeep_PP_77ba5632.jpg';
export const ABOUT_PORTRAIT_SRC = '/assets/aistudio/Sandeep_PP_77ba5632.jpg';

export const PERSONAL_PROFILE: PersonalProfile = {
  name: 'Sandeep Kohar',
  title: 'Web Developer & Graphics Designer',
  phone: '+977 9817486282',
  phoneHref: 'tel:+9779817486282',
  email: 'prajapatisandeepkumar78@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/sandeepkohar/',
  linkedinLabel: 'linkedin.com/in/sandeepkohar',
  instagramUrl:
    'https://www.instagram.com/sandeepkumar_048?avpt=MXM0Nm42YXMwNmp4bw==',
  instagramLabel: '@sandeepkumar_048',
  facebookUrl: 'https://www.facebook.com/sandeepkumarprajapati78',
  facebookLabel: 'facebook.com/sandeepkumarprajapati78',
  currentLocation: 'Kathmandu, Bagmati Province',
  hometown: 'Kapilvastu, Lumbini',
  aboutBio:
    'Motivated Computer Engineering student skilled in HTML, CSS, graphic designing, and social media post design. Proficient in Microsoft Word and Excel, with a strong understanding of computer technical aspects. Passionate about web development, creative design, and applying technology to solve real-world problems.',
  certifications: ['Graphic Designer', 'Web Developer'],
};

export const EDUCATION_HISTORY: EducationEntry[] = [
  {
    id: 'be-computer',
    degree: 'Bachelor of Computer Engineering',
    institution: 'Himalayan White House International College, Putalisadak',
    period: '2024 – Present',
  },
  {
    id: 'slc',
    degree: 'SLC (+2)',
    institution: 'Kalika Manavgyan Secondary School, Butwal',
    period: '2022 – 2024',
  },
  {
    id: 'see',
    degree: 'SEE',
    institution: 'Shree Tilaurakot Secondary School',
    period: '2012 – 2022',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend-technical',
    label: 'Front-End & Technical',
    items: [
      'HTML',
      'CSS',
      'Responsive Web Design',
      'Basic Computer Troubleshooting',
      'Computer Hardware & Software',
    ],
  },
  {
    id: 'design-skills',
    label: 'Design Skills',
    items: [
      'Graphic Designing',
      'Social Media Post Designing',
      'Front-End UI/UX Design',
    ],
  },
  {
    id: 'tools-software',
    label: 'Tools & Software',
    items: ['Figma / Canva', 'Microsoft Word', 'Microsoft Excel'],
  },
  {
    id: 'soft-skills',
    label: 'Soft Skills',
    items: [
      'Communication',
      'Teamwork',
      'Problem-Solving',
      'Leadership & Adaptability',
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Web Dev',
  'Brand Identity',
  'Full-Stack',
  'Print & Visual',
];

export const WEB_SHOWCASE_FILTERS: Array<{ label: string; value: ProjectCategory }> = [
  { label: 'All Web', value: 'All' },
  { label: 'Web Dev', value: 'Web Dev' },
  { label: 'Full-Stack', value: 'Full-Stack' },
];

export const GRAPHICS_SHOWCASE_FILTERS: Array<{ label: string; value: ProjectCategory }> = [
  { label: 'All Graphics', value: 'All' },
  { label: 'Brand Identity', value: 'Brand Identity' },
  { label: 'Print & Visual', value: 'Print & Visual' },
];

export const STACK_AND_TOOLS: string[] = [
  'HTML',
  'CSS',
  'Responsive Web Design',
  'Front-End UI/UX Design',
  'Graphic Designing',
  'Social Media Post Designing',
  'Figma / Canva',
  'Microsoft Word',
  'Microsoft Excel',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'biodiagnostics-path-labs',
    title: 'Biodiagnostics Path Labs',
    client: 'Bio Diagnostics · Reference Lab',
    year: '2026',
    showcase: 'web',
    category: 'Web Dev',
    disciplines: ['Web Dev', 'Healthcare Platform'],
    formatSpec: 'Responsive Web · Patient Portal · Booking UI',
    domainUrl: 'biodiagnostics.com.np',
    summary:
      'Modern clinical website for an ISO 15189:2022 certified reference laboratory across Sukedhara, Kathmandu and Gwarko, Lalitpur featuring online test booking, report lookup, patient portal access, and free home sample collection.',
    role: 'Web Developer & UI Designer',
    timeline: 'Recent · 2026',
    challenge:
      'Patients across Kathmandu and Lalitpur needed a trustworthy, easy-to-navigate diagnostic platform to browse health packages, book free home sample collections, and check verified lab reports online.',
    solution:
      'Engineered a high-trust healthcare web interface with clear Book Test and View Reports actions, dedicated Patient Portal access, theme switcher, instant WhatsApp support, and responsive clinical clarity.',
    deliverables: [
      'Responsive Healthcare Website',
      'Online Test Booking & Packages UI',
      'Patient Portal & Report Access',
      'Light / Dark Mode & WhatsApp Support',
    ],
    metrics: [
      { label: 'Accreditation', value: 'ISO 15189' },
      { label: 'Service Centers', value: '2 Branches' },
      { label: 'Home Collection', value: 'Free Pickup' },
    ],
    image: '/assets/aistudio/image_5b9c49ca.png',
    imageAlt:
      'Biodiagnostics Path Labs reference laboratory website displaying Nepal Government Approved ISO 15189:2022 badge, Book Test and View Reports actions, Patient Portal, and modern clinical lab photography',
    imageCropClass: 'object-contain object-center bg-white',
  },
  {
    id: 'elab-nepal-campaign',
    title: 'eLab Nepal Campaign Suite',
    client: 'eLab Nepal Pvt. Ltd.',
    year: '2026',
    showcase: 'graphics',
    category: 'Brand Identity',
    disciplines: ['Graphic Design', 'Healthcare Campaigns'],
    formatSpec: '6-Piece Bilingual Campaign · Social · Mobile App & Festive',
    summary:
      'Bilingual Nepali and English digital marketing and brand campaign suite for eLab Nepal Pvt. Ltd., highlighting free home sample collection, family lab care across all age groups, mobile app access, and festive community greetings.',
    role: 'Graphic Designer',
    timeline: 'Apr 2026 – Present',
    challenge:
      'eLab Nepal needed trustworthy, warm, and immediately scannable healthcare visuals across web banners, social feeds, festive greetings, and mobile app promotions that resonated with families across Kathmandu.',
    solution:
      'Built a cohesive clinical blue, amber-gold, and crisp white visual system pairing friendly family and phlebotomist photography with structured service iconography, Nepali-English headlines, and clear booking calls to action.',
    deliverables: [
      'Family Health Web Hero Banner (Nepali & English)',
      'Smart Home Sample Collection Campaign Poster',
      'In-Home Phlebotomist Service Ad',
      'Full Lab Care 4-Segment Collage Poster',
      'eLab Mobile App Feature Promo Graphic',
      'Bhai Tika Festive Brand Greeting',
    ],
    metrics: [
      { label: 'Campaign Plates', value: '6 Designs' },
      { label: 'Languages', value: 'EN + NP' },
      { label: 'Care Tracks', value: '4 Segments' },
    ],
    image: '/assets/aistudio/elab_web_65653572.jpg',
    imageAlt:
      'eLab Nepal family health promotional web banner reading Check Today Stay Healthy Tomorrow with Free Sample Collection, Accurate Reports, Fast Turnaround Time, and Experienced Medical Professionals',
    imageCropClass: 'object-contain object-center bg-[#F5F7FA]',
    gallery: [
      {
        src: '/assets/aistudio/elab_web_65653572.jpg',
        alt: 'eLab Nepal bilingual family health banner with Lab Service at Home, four diagnostic highlights, and Kathmandu contact details',
        label: 'Family Health Banner',
      },
      {
        src: '/assets/aistudio/Health_Nw_78a9623d.jpg',
        alt: 'eLab Nepal Smart Health Check-up campaign poster showcasing Free Home Sample Collection, hexagonal service visuals, and app store badges',
        label: 'Smart Check-up Campaign',
      },
      {
        src: '/assets/aistudio/e-lb_c0197248.png',
        alt: 'eLab Nepal Sample Collection Made Easy poster showing in-home phlebotomist service, Safe and Hygienic highlights, and booking numbers',
        label: 'Home Sample Collection',
      },
      {
        src: '/assets/aistudio/care_7af41d08.jpg',
        alt: 'eLab Nepal Full Lab Care Right at Home poster featuring Women Care, Corporate Care, Child Care, and Elder Care around the eLab logo',
        label: 'Full Lab Care Poster',
      },
      {
        src: '/assets/aistudio/Ready_wherever_17fa5dbb.png',
        alt: 'eLab Nepal mobile app promotional design featuring smartphone UI for View Reports, Book Appointment, My Records, and Secure Private health tracking',
        label: 'Mobile App Promo',
      },
      {
        src: '/assets/aistudio/elab_Bhaitika_9701ce54.png',
        alt: 'eLab Nepal Happy Bhai Tika festive greeting poster with traditional brother-sister tika illustration, oil lamps, and Nepali calligraphy',
        label: 'Bhai Tika Greeting',
      },
    ],
  },
  {
    id: 'elab-print-diagnostic-suite',
    title: 'eLab Print & Health Packages',
    client: 'eLab Nepal Pvt. Ltd.',
    year: '2026',
    showcase: 'graphics',
    category: 'Print & Visual',
    disciplines: ['Print Collateral', 'Health Package Posters'],
    formatSpec: '6-Piece Print Suite · Bi-Fold Brochure · Newspaper Ad · Posters',
    summary:
      'Print-ready collateral and diagnostic package showcase for eLab Nepal covering a bi-fold service brochure, 6-step bilingual newspaper print ad, doorstep lab poster, 40-parameter whole body screening charts, and PCOS/PCOD package visuals.',
    role: 'Graphic Designer',
    timeline: 'Apr 2026 – Present',
    challenge:
      'Communicating dense clinical test panels—including 40-parameter whole body profiles and hormonal PCOS/PCOD panels—in clear, approachable layouts across print brochures, newspapers, and social flyers.',
    solution:
      'Designed structured multi-column clinical typography, numbered diagnostic checklists, hexagonal step diagrams, and high-contrast navy-and-amber framing that keep every test parameter and booking number effortless to read.',
    deliverables: [
      'Bi-Fold Print Brochure ("Your Health Is Our Priority")',
      'Bilingual Newspaper Print Advertisement (6-Step Flow)',
      'Doorstep Lab Campaign Poster ("Your Health. Your Home.")',
      'Whole Body Screening Package Promo & 40-Parameter Chart',
      'PCOS/PCOD Special Health Package Flyer',
    ],
    metrics: [
      { label: 'Print & Posters', value: '6 Pieces' },
      { label: 'Test Parameters', value: '40+ Listed' },
      { label: 'Media Formats', value: 'Print + Web' },
    ],
    image: '/assets/aistudio/brochure_94dba48a.png',
    imageAlt:
      'eLab Nepal bi-fold print brochure titled Your Health Is Our Priority showing Home Sample Collection, Accurate Results, Digital Report on Time, and Customer Care Support',
    imageCropClass: 'object-contain object-center bg-[#F5F7FA]',
    gallery: [
      {
        src: '/assets/aistudio/brochure_94dba48a.png',
        alt: 'eLab Nepal bi-fold print brochure mockup reading Your Health Is Our Priority with clinical icons and Kathmandu booking information',
        label: 'Bi-Fold Print Brochure',
      },
      {
        src: '/assets/aistudio/1new_elab_newspaper_9e9047c1.png',
        alt: 'eLab Nepal bilingual newspaper advertisement featuring 6 hexagonal diagnostic steps from online booking to digital reports',
        label: 'Newspaper Print Ad',
      },
      {
        src: '/assets/aistudio/elab_poster_9e655c99.png',
        alt: 'eLab Nepal doorstep sample collection poster reading Your Health. Your Home. Your Time. with phlebotomist photography and booking numbers',
        label: 'Doorstep Lab Poster',
      },
      {
        src: '/assets/aistudio/whole_body_206ea819.png',
        alt: 'eLab Nepal Whole Body Screening Package promotional poster featuring 40 Parameters included at Rs. 3499 with eLab phlebotomist',
        label: 'Whole Body Promo',
      },
      {
        src: '/assets/aistudio/whole_body2_1e983596.png',
        alt: 'eLab Nepal 40-parameter Whole Body Screening breakdown chart detailing CBC, Diabetes Profile, Lipid Profile, Bones Profile, Thyroid Panel, LFT, and RFT',
        label: '40-Parameter Test Chart',
      },
      {
        src: '/assets/aistudio/PCOS_78398f7e.png',
        alt: 'eLab Nepal PCOS/PCOD Special Health Package poster listing 8 hormonal tests, home booking steps, and WhatsApp support',
        label: 'PCOS/PCOD Package',
      },
    ],
  },
  {
    id: 'kesun-language-campaigns',
    title: 'KESUN Language Center Campaigns',
    client: 'KESUN International Language Center',
    year: '2026',
    showcase: 'graphics',
    category: 'Brand Identity',
    disciplines: ['Graphic Design', 'Education Marketing'],
    formatSpec: '3-Piece Social Campaign · Square 1:1 · Course Promos',
    summary:
      'Cohesive three-part social media enrollment campaign for KESUN International Language Center (Jyatha, Thamel), spotlighting Mandarin language training, native Chinese instructors, and online speaking classes across navy, sky-blue, and burgundy visual treatments.',
    role: 'Graphic Designer',
    timeline: 'Recent · 2026',
    challenge:
      'KESUN needed scroll-stopping enrollment creatives that clearly differentiated its in-person and online Chinese language programs while keeping its bilingual crest, Thamel location, and inquiry number unmistakable.',
    solution:
      'Crafted bold angled geometric color blocks, clean portrait cutouts, structured speaking-practice checklists, and high-contrast Apply Now / Join Now actions tailored for Facebook and Instagram feeds.',
    deliverables: [
      'Chinese Language Course Enrollment Creative (Navy)',
      'Professional Online Chinese Course Ad (Sky Blue)',
      'Academic Journey Course Highlight Poster (Burgundy)',
      'Unified Bilingual Logo & Contact Footer System',
    ],
    metrics: [
      { label: 'Campaign Creatives', value: '3 Designs' },
      { label: 'Canvas Format', value: '1:1 Social' },
      { label: 'Color Systems', value: '3 Editions' },
    ],
    image: '/assets/aistudio/Kesun3_d8add5a1.png',
    imageAlt:
      'KESUN International Language Center Chinese Language Course social ad with deep navy geometric panel, student portrait, Jyatha Thamel location, and red Apply Now button',
    imageCropClass: 'object-contain object-center bg-[#F5F7FA]',
    gallery: [
      {
        src: '/assets/aistudio/Kesun3_d8add5a1.png',
        alt: 'KESUN International Language Center Chinese Language Course promotional poster in deep navy blue with portrait photography and Apply Now CTA',
        label: 'Chinese Course (Navy)',
      },
      {
        src: '/assets/aistudio/Kesun4_8e9cbff3.png',
        alt: 'KESUN Professional Chinese Course online learning poster featuring laptop instructor mockup, Learning Speaking Conversation Practice checklist, and Join Now CTA',
        label: 'Online Course Promo',
      },
      {
        src: '/assets/aistudio/Kesun5_3279ff32.png',
        alt: 'KESUN Chinese Language Course burgundy promotional graphic highlighting native Chinese speakers and experienced instructors',
        label: 'Chinese Course (Burgundy)',
      },
    ],
  },
  {
    id: 'syneo-labs-campaign',
    title: 'Syneo Labs Tech Campaign',
    client: 'Syneo Labs',
    year: '2026',
    showcase: 'graphics',
    category: 'Brand Identity',
    disciplines: ['Graphic Design', 'Brand & Social Media'],
    formatSpec: '3-Piece Brand Suite · Promotional · 3D Web Ad · Festive',
    summary:
      'Multi-format brand campaign suite for Syneo Labs (“Where Creativity Meets Innovation”) spanning a 16:9 tech services showcase, a 3D website-upgrade social ad, and an ornate Laxmi Puja festival greeting unified by Syneo’s signature blue-to-violet identity.',
    role: 'Graphic Designer',
    timeline: 'Recent · 2026',
    challenge:
      'Syneo Labs needed versatile social and promotional graphics—from digital agency service pitches to seasonal Nepali festival greetings—that stayed unmistakably on-brand and drove direct website inquiries.',
    solution:
      'Combined expressive display typography, 3D visual storytelling on a search bar motif, and festive marigold-and-arch illustration framed by consistent Syneo Labs logo lockups and pill contact bars.',
    deliverables: [
      'Tech Problem Solving Promotional Banner (16:9)',
      '3D Website Upgrade Social Media Creative',
      'Laxmi Puja Festive Greeting Poster',
      'Unified Brand Contact Pill & Visual System',
    ],
    metrics: [
      { label: 'Campaign Plates', value: '3 Designs' },
      { label: 'Core Services', value: '4 Tracks' },
      { label: 'Brand Focus', value: 'Tech & Web' },
    ],
    image: '/assets/aistudio/every_syneo_48d331e7.png',
    imageAlt:
      'Syneo Labs promotional graphic design titled Tech Problem Solving featuring Web Development, SEO Optimization, AI Automation, Social Media Marketing, contact details, and a blue-to-violet gradient accent with laptop presenter',
    imageCropClass: 'object-contain object-center bg-white',
    gallery: [
      {
        src: '/assets/aistudio/every_syneo_48d331e7.png',
        alt: 'Syneo Labs promotional graphic design titled Tech Problem Solving showcasing Web Development, SEO Optimization, AI Automation, and Social Media Marketing',
        label: 'Tech Services Banner',
      },
      {
        src: '/assets/aistudio/syneo7_8a189253.png',
        alt: 'Syneo Labs Your Business Deserves a Better Website ad featuring a 3D character seated on a search bar reading I want to upgrade my website',
        label: 'Website Upgrade Ad',
      },
      {
        src: '/assets/aistudio/_____________syneo_f4fe7069.png',
        alt: 'Syneo Labs Laxmi Puja festival greeting poster with marigold garlands, glowing diyas, ornate blue arch, and Nepali wishes',
        label: 'Laxmi Puja Greeting',
      },
    ],
  },
  {
    id: 'biodiagnostics-print-campaign',
    title: 'Biodiagnostics PCOD/S Poster',
    client: 'Bio Diagnostics · Reference Lab',
    year: '2026',
    showcase: 'graphics',
    category: 'Print & Visual',
    disciplines: ['Graphic Design', 'Clinical Awareness'],
    formatSpec: '4:5 Diagnostic Poster · Icon System · Bilingual Tagline',
    summary:
      'Clinical awareness and diagnostic test poster for ISO 15189:2022 certified Biodiagnostics Path Labs, visually organizing 7 common PCOD/S symptoms alongside a 7-biomarker hormone panel and bilingual Nepali health messaging.',
    role: 'Graphic Designer',
    timeline: 'Recent · 2026',
    challenge:
      'Educating patients on hormonal health symptoms and complex laboratory biomarkers (LH, FSH, DHEAS, TSH, Prolactin, Fasting Insulin) in a calm, trustworthy, and approachable single-page layout.',
    solution:
      'Paired calming teal-and-navy clinical gradients with custom circular symptom icons, an easy-to-scan hormone panel card, ISO accreditation badges, and clear Kathmandu & Lalitpur branch contacts.',
    deliverables: [
      'PCOD/S Clinical Awareness Poster (4:5)',
      '7-Symptom Custom Icon Grid',
      'Hormonal Biomarker Panel Card',
      'ISO 15189 & Dual-Branch Footer Layout',
    ],
    metrics: [
      { label: 'Panel Tests', value: '7 Markers' },
      { label: 'Symptom Icons', value: '7 Visuals' },
      { label: 'Lab Branches', value: '2 Locations' },
    ],
    image: '/assets/aistudio/PCOD_a639f545.png',
    imageAlt:
      'Biodiagnostics Path Labs PCOD/S Test clinical awareness poster showing ISO 15189 certification, 7 common signs icon grid, hormone test panel, and Kathmandu and Lalitpur branch details',
    imageCropClass: 'object-contain object-center bg-[#F5F7FA]',
  },
  {
    id: 'devflow-fullstack',
    title: 'DevFlow Cloud Platform',
    client: 'DevFlow Technologies',
    year: '2024',
    showcase: 'web',
    category: 'Full-Stack',
    disciplines: ['Full-Stack', 'TypeScript Web App'],
    formatSpec: 'React · Node.js · Live Telemetry UI',
    domainUrl: 'console.devflow.dev',
    summary:
      'Real-time developer deployment console with live build status streams, interactive TypeScript snippet previews, and edge latency telemetry.',
    role: 'Full-Stack Web Developer',
    timeline: '12 Weeks',
    challenge:
      'Engineering teams struggled to diagnose staging rollouts and API latency spikes across fragmented CLI logs and slow legacy monitoring tools.',
    solution:
      'Architected a responsive full-stack web application using React, Node.js, and WebSocket event streams paired with a razor-sharp monochrome and lime UI system.',
    deliverables: [
      'Full-Stack React & Node App',
      'Live Deployment Pipeline UI',
      'Interactive Code & Latency Views',
      'Reusable Component Library',
    ],
    metrics: [
      { label: 'Deploy Debugging Time', value: '-61%' },
      { label: 'Daily Active Devs', value: '14,200+' },
      { label: 'API Render Latency', value: '42ms' },
    ],
    image: '/src/assets/images/work_webdev_webapp_1795362854512.jpg',
    imageAlt:
      'DevFlow full-stack developer platform dashboard showing deployment pipeline status, TypeScript code preview, and real-time web latency chart',
  },
  {
    id: 'casa-luna-architecture',
    title: 'Casa Luna Architecture Site',
    client: 'Atelier Aeterna Architecture',
    year: '2025',
    showcase: 'web',
    category: 'Web Dev',
    disciplines: ['Web Design', 'Editorial Grid'],
    formatSpec: 'Next.js · Tailwind CSS · Motion Transitions',
    domainUrl: 'aeterna.studio',
    summary:
      'Architectural studio portfolio built on an asymmetric Swiss grid showcasing brutalist concrete residences with fluid full-bleed project transitions and instant filtering.',
    role: 'Web Designer & Frontend Engineer',
    timeline: '7 Weeks',
    challenge:
      'The practice’s high-resolution photography was weighed down by heavy slideshows and rigid templates that obscured spatial storytelling on mobile and desktop.',
    solution:
      'Designed and coded a calm monochrome portfolio anchored by acid-lime micro-cues, responsive AVIF media pipelines, and tactile project index pages.',
    deliverables: [
      'Interactive Portfolio Architecture',
      'Responsive Image Optimization',
      'CMS Project Case Templates',
      'Accessibility & SEO Audit',
    ],
    metrics: [
      { label: 'Avg. Session Depth', value: '4.6 pages' },
      { label: 'Client Inquiries', value: '+88%' },
      { label: 'First Input Delay', value: '12ms' },
    ],
    image: '/src/assets/images/web_kinetix_architecture_1795365016023.jpg',
    imageAlt:
      'Atelier Aeterna architecture website showing Casa Luna coastal concrete villa hero and 4-column project showcase grid inside a sleek browser frame',
  },
  {
    id: 'ascent-wealth-app',
    title: 'Ascent Wealth Web App',
    client: 'Ascent Capital Partners',
    year: '2025',
    showcase: 'web',
    category: 'Full-Stack',
    disciplines: ['Web Design', 'Responsive SaaS'],
    formatSpec: 'React · TypeScript · Desktop & Mobile UI',
    domainUrl: 'app.ascentwealth.co',
    summary:
      'Responsive cross-device wealth portal combining real-time portfolio growth analytics, allocation breakdowns, and instant account ledger views across desktop and mobile.',
    role: 'Lead UI & Full-Stack Web Developer',
    timeline: '11 Weeks',
    challenge:
      'High-net-worth clients needed clarity across multi-custodian portfolios without wading through dense spreadsheets or inconsistent mobile screens.',
    solution:
      'Engineered a unified responsive design system and React web application with tabular financial typography, accessible SVG charting, and synchronized mobile views.',
    deliverables: [
      'Responsive Web & Mobile UI Kit',
      'Interactive Portfolio Charts',
      'Account & Allocation API Layer',
      'Design Token Documentation',
    ],
    metrics: [
      { label: 'Mobile Adoption', value: '+112%' },
      { label: 'Task Completion', value: '96.4%' },
      { label: 'Quarterly Retention', value: '98%' },
    ],
    image: '/src/assets/images/web_solara_fintech_1795365016327.jpg',
    imageAlt:
      'Ascent Wealth responsive fintech web application displayed on desktop browser and mobile screen featuring net worth metrics and lime portfolio growth curve',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'frontend-dev',
    label: 'Frontend Dev',
    side: 'left',
    accent: '#F97316',
    description:
      'Responsive, accessible web interfaces engineered with React, TypeScript, Tailwind CSS, and fluid motion.',
    relatedCategory: 'Web Dev',
    targetSection: '#web-showcase',
  },
  {
    id: 'fullstack-apps',
    label: 'Full-Stack Apps',
    side: 'left',
    accent: '#0EA5E9',
    description:
      'End-to-end web applications with clean Node.js APIs, real-time dashboards, and dependable database schemas.',
    relatedCategory: 'Full-Stack',
    targetSection: '#web-showcase',
  },
  {
    id: 'web-performance',
    label: 'Web Performance',
    side: 'left',
    accent: '#18181B',
    description:
      'Technical SEO, semantic markup, and Core Web Vitals tuning so every website loads fast and scales cleanly.',
    relatedCategory: 'Web Dev',
    targetSection: '#web-showcase',
  },
  {
    id: 'brand-identity',
    label: 'Brand Identity',
    side: 'right',
    accent: '#EAB308',
    description:
      'Distinctive logos, packaging systems, color palettes, and art direction that give brands unmistakable presence.',
    relatedCategory: 'Brand Identity',
    targetSection: '#graphics-showcase',
  },
  {
    id: 'print-editorial',
    label: 'Print & Editorial',
    side: 'right',
    accent: '#EC4899',
    description:
      'Swiss-inspired poster campaigns, books, pitch decks, and print-ready artwork crafted with typographic precision.',
    relatedCategory: 'Print & Visual',
    targetSection: '#graphics-showcase',
  },
  {
    id: 'visual-systems',
    label: 'Visual Systems',
    side: 'right',
    accent: '#22C55E',
    description:
      'Cohesive graphic guidelines, custom iconography, and social campaign kits that bridge digital and physical media.',
    relatedCategory: 'Brand Identity',
    targetSection: '#graphics-showcase',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Concept',
    description:
      'Aligning on your brand voice, visual direction, and technical site architecture before a single pixel or line of code.',
    deliverables: ['Creative direction & moodboards', 'Site map & wireframes', 'Tech stack & asset plan'],
    rotationClass: 'md:-rotate-2 md:translate-y-4',
  },
  {
    number: '02',
    title: 'Design & Code',
    description:
      'Crafting bold graphic identities alongside clean, responsive React & TypeScript builds with seamless motion.',
    deliverables: ['Brand & graphic collateral', 'Responsive web engineering', 'Interactive UI & CMS setup'],
    rotationClass: 'md:rotate-[1.5deg] md:-translate-y-2',
  },
  {
    number: '03',
    title: 'Launch',
    description:
      'Auditing speed, cross-browser fidelity, and print/export files to ship with clarity and zero handoff friction.',
    deliverables: ['Core Web Vitals & SEO QA', 'Print-ready & SVG brand kit', 'Production deploy & support'],
    rotationClass: 'md:-rotate-[1.5deg] md:translate-y-3',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'elab-nepal-endorsement',
    quote:
      'Sandeep has a strong eye for clean, trustworthy healthcare visuals. From our bilingual Nepali-English home collection campaigns to the 40-parameter brochure and newspaper ad, he delivers every creative on time and ready for both print and social media.',
    author: 'Bikash Adhikari',
    role: 'Marketing Coordinator',
    company: 'eLab Nepal Pvt. Ltd.',
    project: 'Healthcare Campaigns & Print Suite',
    location: 'Kathmandu',
    date: 'Apr 2026',
    initials: 'BA',
    avatarBg: '#E6F0FA',
  },
  {
    id: 'biodiagnostics-endorsement',
    quote:
      'Our Sukedhara and Gwarko patients needed a fast, clear website to book tests and view reports online. Sandeep built a responsive interface that fits our ISO 15189 clinical standards and paired it with clear PCOD/S awareness posters.',
    author: 'Dr. Pratiksha Shrestha',
    role: 'Operations Lead',
    company: 'Biodiagnostics Path Labs',
    project: 'Lab Website & Clinical Posters',
    location: 'Kathmandu & Lalitpur',
    date: 'Mar 2026',
    initials: 'PS',
    avatarBg: '#E5F5EC',
  },
  {
    id: 'syneo-labs-endorsement',
    quote:
      'Whether it is our tech service banners, 3D website upgrade creatives, or festive Laxmi Puja greetings, Sandeep keeps our visual identity sharp and consistent. Understanding both web development and graphic design makes working with him effortless.',
    author: 'Roshan Gurung',
    role: 'Co-Founder',
    company: 'Syneo Labs',
    project: 'Brand & Social Media Campaigns',
    location: 'Kathmandu',
    date: 'Oct 2026',
    initials: 'RG',
    avatarBg: '#EDE9FE',
  },
  {
    id: 'kesun-language-endorsement',
    quote:
      'Our Chinese language course campaigns immediately stood out across Facebook and Instagram. Sandeep turned course highlights, native-speaker benefits, and our Thamel branch details into crisp, easy-to-read ads that brought steady student inquiries.',
    author: 'Suman Tamang',
    role: 'Program Manager',
    company: 'KESUN International Language Center',
    project: 'Course Enrollment Creatives',
    location: 'Jyatha, Thamel',
    date: 'Feb 2026',
    initials: 'ST',
    avatarBg: '#FEF3C7',
  },
  {
    id: 'rotaract-hwic-endorsement',
    quote:
      'As our IT Head and Graphic Designer, Sandeep brings real dependability to every club initiative. From quick technical troubleshooting to cohesive event posters and digital outreach, he consistently raises the standard for our campus team.',
    author: 'Aayusha Karki',
    role: 'Club President',
    company: 'Rotaract Club of HWIC',
    project: 'IT Leadership & Event Graphics',
    location: 'Putalisadak, Kathmandu',
    date: 'Jan 2026',
    initials: 'AK',
    avatarBg: '#FCE7F3',
  },
  {
    id: 'hult-prize-hwic-endorsement',
    quote:
      'Sandeep helped unify our entire campus pitch season across social platforms. His promotional visuals were energetic, well-structured, and always delivered ahead of tight student-event deadlines.',
    author: 'Nischal Basnet',
    role: 'Campus Director',
    company: 'Hult Prize at HWIC',
    project: 'Campus Event Branding',
    location: 'Kathmandu',
    date: 'Feb 2026',
    initials: 'NB',
    avatarBg: '#E0F2FE',
  },
];

export const CAREER_HISTORY: CareerEntry[] = [
  {
    id: 'syneo-labs',
    role: 'Graphic Designer',
    company: 'Syneo Labs',
    periodStart: 'Oct 2026',
    periodEnd: 'Present',
    impact:
      'Designing promotional graphics, social media visuals, and brand campaign assets for Syneo Labs’ tech and digital services.',
    highlights: [
      'Designed promotional campaign graphics and social media visuals highlighting Web Development, SEO Optimization, AI Automation, and Social Media Marketing.',
      'Crafted cohesive brand typography, visual hierarchy, and digital marketing collateral aligned with Syneo Labs’ identity.',
      'Collaborated on creative concepts to present tech solutions clearly and engagingly across digital platforms.',
    ],
  },
  {
    id: 'elab-nepal',
    role: 'Graphic Designer',
    company: 'eLab Nepal Pvt. Ltd.',
    periodStart: 'Apr 2026',
    periodEnd: 'Present',
    impact:
      'Creating Nepali & English marketing graphics, healthcare campaign visuals, branding, and video scripts for eLab Nepal.',
    highlights: [
      'Created engaging social media content, advertisements, and promotional designs for eLab Nepal.',
      'Developed Nepali and English marketing content for healthcare and diagnostic services.',
      'Planned creative campaigns for home sample collection, health awareness, and special offers.',
      'Managed branding, visual concepts, video scripts, and digital marketing campaigns to boost engagement.',
    ],
  },
  {
    id: 'rotaract-hwic',
    role: 'IT Head & Graphic Designer',
    company: 'Rotaract Club of HWIC',
    periodStart: 'Mar 2025',
    periodEnd: 'Present',
    impact:
      'Leading the IT team and designing cohesive event graphics and digital communications for Rotaract Club of HWIC.',
    highlights: [
      'Led the IT team, managing technical tasks and digital communications for club activities.',
      'Designed creative graphics and social media posts for events and campaigns.',
      'Ensured consistent branding and increased audience engagement through effective design and technical support.',
    ],
  },
  {
    id: 'whitehouse-innovator',
    role: 'Graphic Designer',
    company: 'WhiteHouse Innovator',
    periodStart: 'Dec 2025',
    periodEnd: 'Present',
    impact:
      'Designing social media visuals and digital marketing materials to promote IT club events and initiatives.',
    highlights: [
      'Designed graphics and social media content to promote IT club events and initiatives.',
      'Collaborated with members to ensure professional and visually engaging designs.',
      'Produced digital materials that supported event marketing and enhanced club visibility.',
    ],
  },
  {
    id: 'hult-prize-hwic',
    role: 'Graphic Designer',
    company: 'Hult Prize at HWIC',
    periodStart: 'Nov 2025',
    periodEnd: 'Feb 2026',
    impact:
      'Crafted event promotional graphics, social campaigns, and unified cross-platform branding for Hult Prize at HWIC.',
    highlights: [
      'Created visually compelling graphics and social media posts for event promotion.',
      'Designed marketing materials to boost engagement and visibility.',
      'Collaborated with the team to maintain consistent branding across platforms.',
    ],
  },
];

export const HIGHLIGHT_ITEMS: HighlightItem[] = [
  // Projects
  {
    id: 'proj-biodiagnostics-web',
    category: 'Project',
    title: 'Biodiagnostics Path Labs Website',
    organization: 'Bio Diagnostics · Reference Laboratory',
    period: '2026',
    summary:
      'Responsive healthcare web platform for an ISO 15189:2022 reference lab across Sukedhara, Kathmandu and Gwarko, Lalitpur with online test booking, patient portal, and report viewing.',
    detail: 'Healthcare Web Development',
    tags: ['Responsive Web', 'Patient Portal', 'Diagnostic UI'],
  },
  {
    id: 'proj-elab-campaigns',
    category: 'Project',
    title: 'eLab Nepal Digital Campaign Suite',
    organization: 'eLab Nepal Pvt. Ltd.',
    period: '2026',
    summary:
      'Bilingual Nepali and English diagnostic awareness campaigns, home sample collection promos, and cohesive web-ready brand visuals.',
    detail: 'Healthcare Branding & Digital Campaigns',
    tags: ['Social Media Design', 'Bilingual Copy', 'Brand Visuals'],
  },
  {
    id: 'proj-portfolio-resume',
    category: 'Project',
    title: 'Interactive Portfolio & Resume Builder',
    organization: 'Personal Engineering Project',
    period: '2026',
    summary:
      'Responsive React and TypeScript portfolio featuring slide-wise Web and Graphics showcases, qualification timeline, and instant PDF resume export.',
    detail: 'Front-End Web Engineering',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  // Awards & Recognitions
  {
    id: 'award-web-developer',
    category: 'Award',
    title: 'Certified Web Developer',
    organization: 'Web Development Certification',
    period: '2025',
    summary:
      'Recognized for hands-on proficiency in semantic HTML, modern CSS, responsive web architecture, and accessible front-end UI implementation.',
    detail: 'Technical Certification',
    tags: ['HTML & CSS', 'Responsive Web', 'UI Engineering'],
  },
  {
    id: 'award-graphic-designer',
    category: 'Award',
    title: 'Certified Graphic Designer',
    organization: 'Graphic Design Certification',
    period: '2025',
    summary:
      'Awarded for mastery of visual hierarchy, brand identity craft, promotional poster design, and high-engagement social media campaigns.',
    detail: 'Design Certification',
    tags: ['Graphic Design', 'Visual Identity', 'Campaign Art'],
  },
  {
    id: 'award-hult-prize-recognition',
    category: 'Award',
    title: 'Hult Prize Campus Design Contribution',
    organization: 'Hult Prize at HWIC',
    period: '2025 – 2026',
    summary:
      'Acknowledged for elevating campus-wide event visibility through consistent multi-platform branding and promotional design materials.',
    detail: 'Campus Innovation Recognition',
    tags: ['Event Branding', 'Marketing Visuals', 'Team Collaboration'],
  },
  // Community & Leadership
  {
    id: 'comm-rotaract-hwic',
    category: 'Community',
    title: 'IT Head & Graphic Designer',
    organization: 'Rotaract Club of HWIC',
    period: 'Mar 2025 – Present',
    summary:
      'Leading the club IT team, coordinating technical operations and digital communications, and designing visuals for community service initiatives.',
    detail: 'Youth Leadership & Tech',
    tags: ['IT Leadership', 'Community Service', 'Digital Comms'],
  },
  {
    id: 'comm-whitehouse-innovator',
    category: 'Community',
    title: 'Graphic Designer & Club Contributor',
    organization: 'WhiteHouse Innovator',
    period: 'Dec 2025 – Present',
    summary:
      'Partnering with Computer Engineering peers to promote tech workshops, hackathons, and student innovation initiatives across campus.',
    detail: 'Student Tech Community',
    tags: ['IT Club', 'Workshop Promos', 'Peer Mentorship'],
  },
  {
    id: 'comm-hult-prize-hwic',
    category: 'Community',
    title: 'Creative & Branding Volunteer',
    organization: 'Hult Prize at HWIC',
    period: 'Nov 2025 – Feb 2026',
    summary:
      'Supported student social-entrepreneurship pitch programs with promotional graphics, social campaigns, and unified cross-channel storytelling.',
    detail: 'Social Entrepreneurship',
    tags: ['Startup Community', 'Social Impact', 'Visual Storytelling'],
  },
];
