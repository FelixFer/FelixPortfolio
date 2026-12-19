import { StaticImageData } from 'next/image';
import hangulClassification from '@/assets/img/hangul-prediction.png';
import djongWeather from '@/assets/img/djong-weather.png';
import seiyou from '@/assets/img/seiyou.png';
import quicRecipe from '@/assets/img/quickrecipe1.png';
import gebetApp from '@/assets/img/gebetApp.png';
import gebetApp1 from '@/assets/img/gebetApp1.png';
import gebetApp2 from '@/assets/img/gebetApp2.png';
import gebetApp3 from '@/assets/img/gebetApp3.png';
import gebetApp4 from '@/assets/img/gebetApp4.png';
import sandYay1 from '@/assets/img/sandYay1.png';
import sandYay2 from '@/assets/img/sandYay2.png';
import sandYay3 from '@/assets/img/sandYay3.png';
import sandYay4 from '@/assets/img/sandYay4.png';
import hangul1 from '@/assets/img/hangul1.jpg';
import hangul2 from '@/assets/img/hangul2.jpg';
import hangul3 from '@/assets/img/hangul3.jpg';
import ocr from '@/assets/img/ocr.png';
import ocr1 from '@/assets/img/ocr1.jpg';
import ocr2 from '@/assets/img/ocr2.jpg';
import ocr3 from '@/assets/img/ocr3.jpg';
import ocr4 from '@/assets/img/ocr4.jpg';
import ocr5 from '@/assets/img/ocr5.jpg';
import ocr6 from '@/assets/img/ocr6.jpg';
import ocr7 from '@/assets/img/ocr7.jpg';
import ocr8 from '@/assets/img/ocr8.jpg';
import bookroomRoom from '@/assets/img/room-day.png';

export interface ProjectSlide {
  src: StaticImageData;
  alt: string;
}

export type ProjectDomain = 'Web' | 'Mobile' | 'AI & ML';

export const PROJECT_DOMAINS: readonly ProjectDomain[] = ['Web', 'Mobile', 'AI & ML'] as const;

export interface Project {
  title: string;
  year: string;
  madeAt: string;
  category: string;
  domains: ProjectDomain[];
  featured: boolean;
  description: string;
  tech: string[];
  aspect: 'landscape' | 'portrait';
  thumbnail?: StaticImageData;
  thumbnailAlt?: string;
  href?: string;
  githubUrl?: string;
  slides?: ProjectSlide[];
}

export const projects: Project[] = [
  {
    title: 'iVector Lab Website',
    year: '2026',
    madeAt: 'National Dong Hwa University',
    category: 'Academic Lab Project',
    domains: ['Web'],
    featured: false,
    description:
      'Academic lab website for iVector Lab (CSIE, National Dong Hwa University) pairing a minimalist research layout with pixel-art illustrations, a walkable virtual lab with interactive puzzles, and a protected CMS dashboard.',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Playwright'],
    aspect: 'landscape',
    githubUrl: 'https://github.com/FelixFer/iVector',
  },
  {
    title: 'PaperTrace',
    year: '2026',
    madeAt: 'Personal Project',
    category: 'Personal Project',
    domains: ['Web'],
    featured: false,
    description:
      'A lightweight, account-free note-taking web app with a warm paper-notebook feel, key-based access, Tiptap rich text editing, optional PIN lock, burn-on-read TTL, QR sharing, and client-side Markdown/HTML export.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Tiptap', 'PostgreSQL (Neon)'],
    aspect: 'landscape',
    href: 'https://papertrace-note.vercel.app',
    githubUrl: 'https://github.com/FelixFer/papertrace',
  },
  {
    title: 'Bookroom',
    year: '2026',
    madeAt: 'Personal Project',
    category: 'Personal Project',
    domains: ['Web'],
    featured: true,
    description:
      'An interactive pixel-art study room for book lovers. Click around the room to browse shelves, organize reading statuses on a drag-and-drop Kanban board, log notes and ratings, and toggle between day and night views.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Sass', 'PostgreSQL (Neon)', 'Prisma', 'NextAuth'],
    aspect: 'landscape',
    thumbnail: bookroomRoom,
    thumbnailAlt:
      'Bookroom interactive pixel-art study room with bookshelves, reading desk, notes, and sleeping cat in daylight mode',
    href: 'https://mybookroom.vercel.app/',
    githubUrl: 'https://github.com/FelixFer/bookroom',
  },
  {
    title: 'Tinyworld',
    year: '2026',
    madeAt: 'Personal Project',
    category: 'Personal Project',
    domains: ['Web'],
    featured: false,
    description:
      'A playful interactive hub where personal web experiments and side projects live together in one miniature world.',
    tech: ['TypeScript', 'React', 'Next.js'],
    aspect: 'landscape',
    href: 'https://tinyworld.up.railway.app',
    githubUrl: 'https://github.com/FelixFer/tinyworld',
  },
  {
    title: 'Hangul Syllable Prediction',
    year: '2023',
    madeAt: 'Universitas Multimedia Nusantara',
    category: 'Thesis Project',
    domains: ['Mobile', 'AI & ML'],
    featured: true,
    description:
      'My undergraduate thesis app: draw a Korean Hangul syllable on screen to get the top predicted characters with romanized pronunciation and confidence scores, powered by a Convolutional Neural Network served via Flask to an Expo mobile client.',
    tech: ['Python', 'Flask', 'Expo', 'JavaScript'],
    aspect: 'portrait',
    thumbnail: hangulClassification,
    thumbnailAlt:
      'Hangul Syllable Prediction mobile app showing hand-drawn Korean syllable canvas and top predicted matches with confidence scores',
    slides: [
      {
        src: hangul1,
        alt: 'Hangul Syllable Prediction drawing pad screen for sketching Korean characters',
      },
      {
        src: hangul2,
        alt: 'Hangul Syllable Prediction classification result displaying top matches and probabilities',
      },
      {
        src: hangul3,
        alt: 'Hangul Syllable Prediction character detail and pronunciation guide view',
      },
    ],
  },
  {
    title: 'Central OCR',
    year: '2022',
    madeAt: 'PT Central Artificial Intelligence',
    category: 'Internship Project',
    domains: ['Mobile', 'AI & ML'],
    featured: true,
    description:
      'A mobile app that scans financial and identity documents (invoices, receipts, and ID cards) and converts them into editable text using Optical Character Recognition (OCR). Built the React Native interface from Figma designs during my internship.',
    tech: ['React Native', 'JavaScript'],
    aspect: 'portrait',
    thumbnail: ocr,
    thumbnailAlt:
      'Central OCR mobile app screens for document scanning, credit tracking, and extracted text results',
    slides: [
      { src: ocr1, alt: 'Central OCR mobile app splash and sign-in screen' },
      { src: ocr2, alt: 'Central OCR home dashboard with document scan categories' },
      { src: ocr3, alt: 'Central OCR document camera capture interface' },
      { src: ocr4, alt: 'Central OCR scanned document preview and crop screen' },
      { src: ocr5, alt: 'Central OCR extracted structured text fields result screen' },
      { src: ocr6, alt: 'Central OCR credit usage and transaction history view' },
      { src: ocr7, alt: 'Central OCR API key management screen for business accounts' },
      { src: ocr8, alt: 'Central OCR account settings and profile view' },
    ],
  },
  {
    title: 'Quick Recipe',
    year: '2022',
    madeAt: 'Universitas Multimedia Nusantara',
    category: 'Group Project · Android',
    domains: ['Mobile'],
    featured: true,
    description:
      'An Android app published on Google Play for discovering and sharing home-cooked dishes, featuring keyword search, recipe categories, step-by-step instructions, and user recipe uploads backed by Firebase.',
    tech: ['Java', 'XML', 'Firebase'],
    aspect: 'portrait',
    thumbnail: quicRecipe,
    thumbnailAlt:
      'Quick Recipe Android app browsing food categories, recipe cards, and step-by-step cooking instructions',
    href: 'https://play.google.com/store/apps/details?id=quick_recipe.didi_x_djongers',
  },
  {
    title: 'SeiYou',
    year: '2022',
    madeAt: 'Universitas Multimedia Nusantara',
    category: 'Group Project',
    domains: ['Web', 'Mobile'],
    featured: false,
    description:
      'A community web app for voice-acting enthusiasts to upload audio clips, search recordings by artist or voice type, and listen in a built-in player powered by Ionic React and Firebase.',
    tech: ['Ionic React', 'TypeScript', 'JavaScript', 'CSS', 'Firebase'],
    aspect: 'portrait',
    thumbnail: seiyou,
    thumbnailAlt:
      'SeiYou voice-acting community app showing audio feed, artist search, and playback controls',
    href: 'https://sei-you.vercel.app/welcome',
    githubUrl: 'https://github.com/FelixFer/WeHearYouAll-SeiYou',
  },
  {
    title: 'Gebet App',
    year: '2022',
    madeAt: 'Universitas Multimedia Nusantara',
    category: 'Course Project',
    domains: ['Mobile'],
    featured: false,
    description:
      'A mobile match-list prototype ("Gebet" is Indonesian slang for crush) where users browse profiles, shortlist favorites, and switch between light and dark themes.',
    tech: ['Ionic React', 'TypeScript', 'JavaScript', 'CSS'],
    aspect: 'portrait',
    thumbnail: gebetApp,
    thumbnailAlt:
      'Gebet App mobile prototype displaying profile browsing cards and shortlist controls',
    href: 'https://gebet-app-pi.vercel.app',
    githubUrl: 'https://github.com/FelixFer/GebetApp-Ionic',
    slides: [
      { src: gebetApp1, alt: 'Gebet App home feed listing candidate profiles' },
      { src: gebetApp2, alt: 'Gebet App shortlisted favorites screen' },
      { src: gebetApp3, alt: 'Gebet App dark mode theme view' },
      { src: gebetApp4, alt: 'Gebet App user profile details view' },
    ],
  },
  {
    title: 'SandwichYay',
    year: '2022',
    madeAt: 'Universitas Multimedia Nusantara',
    category: 'Group Project',
    domains: ['Web'],
    featured: false,
    description:
      'An online food-ordering storefront built in pure PHP and MySQL (no framework), paired with an admin dashboard for managing transactions and restocking inventory.',
    tech: ['PHP', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
    aspect: 'landscape',
    thumbnail: sandYay1,
    thumbnailAlt:
      'SandwichYay online food-ordering storefront and menu catalog built with PHP and MySQL',
    githubUrl: 'https://github.com/FelixFer/SandwichYay',
    slides: [
      { src: sandYay1, alt: 'SandwichYay storefront landing page and sandwich menu' },
      { src: sandYay2, alt: 'SandwichYay cart checkout and order placement view' },
      { src: sandYay3, alt: 'SandwichYay admin inventory restock management screen' },
      { src: sandYay4, alt: 'SandwichYay admin order and transaction history dashboard' },
    ],
  },
  {
    title: 'Djongers Weather',
    year: '2021',
    madeAt: 'Universitas Multimedia Nusantara',
    category: 'Group Project',
    domains: ['Web'],
    featured: false,
    description:
      'A lightweight web app for looking up live weather conditions and forecasts by city name around the world.',
    tech: ['React', 'JavaScript', 'HTML', 'CSS'],
    aspect: 'landscape',
    thumbnail: djongWeather,
    thumbnailAlt:
      'Djongers Weather web app displaying live city weather conditions and temperature forecast',
    href: 'https://djong-weather.vercel.app/',
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
