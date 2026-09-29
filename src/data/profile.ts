// All site content lives here — update this file to change what the portfolio shows.
import type { IconType } from 'react-icons';
import { FaEnvelope, FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6';
import { FiverrIcon } from '../components/icons';
import { earliestStart, fullYearsSince, type YearMonth } from '../lib/experience';

export const profile = {
  name: 'Mohammad Ayaz',
  firstName: 'Ayaz',
  role: 'Software Engineer',
  specialty: 'React Native',
  location: 'Karachi, Pakistan',
  email: 'mohammadayazsheikh@gmail.com',
  phone: '+92 314 2354714',
  phoneHref: 'tel:+923142354714',
  whatsapp: 'https://wa.me/923142354714',
  resume: '/files/Mohammad_Ayaz_Resume.pdf',
  languages: ['Urdu', 'English'],
  education: { degree: 'BS Computer Science', school: 'PAF-KIET', years: '2017 – 2021' },
  happyClients: '5+',
};

export type Social = { label: string; href: string; icon: IconType };

export const socials: Social[] = [
  { label: 'GitHub', href: 'https://github.com/MohammadAyazSheikh', icon: FaGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammad-ayaz-870ba4205/', icon: FaLinkedinIn },
  { label: 'Fiverr', href: 'https://www.fiverr.com/mohammad_ayaz', icon: FiverrIcon },
  { label: 'WhatsApp', href: profile.whatsapp, icon: FaWhatsapp },
  { label: 'Email', href: `mailto:${profile.email}`, icon: FaEnvelope },
];

export type Role = {
  company: string;
  title: string;
  location: string;
  start: YearMonth;
  end?: YearMonth; // omitted = current role
  points: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    company: 'Gridizen',
    title: 'Software Engineer',
    location: 'Karachi',
    start: { year: 2024, month: 3 },
    points: [
      'Design and develop cross-platform mobile applications using React Native.',
      'Work closely with backend developers to integrate RESTful APIs and improve app performance.',
      'Own the app release process — store guideline compliance, signing, versioning and OTA updates — publishing to Google Play and the App Store.',
      'Contribute as a front-end developer on the web with Remix and React.js.',
    ],
    stack: ['React Native', 'TypeScript', 'Remix', 'React.js', 'REST APIs', 'OTA updates'],
  },
  {
    company: 'Fugen Services',
    title: 'Software Engineer',
    location: 'Karachi',
    start: { year: 2022, month: 4 },
    end: { year: 2024, month: 3 },
    points: [
      'Developed and maintained mobile applications using React Native, TypeScript, Zustand and Redux.',
      'Built a sync engine for an offline-first POS application using WatermelonDB and Supabase.',
      'Integrated Firebase for real-time database, authentication, maps and push notifications.',
      'Created custom REST APIs with Express.js and real-time communication with Socket.io.',
      'Optimised app performance, reducing load times through efficient state management.',
    ],
    stack: ['React Native', 'TypeScript', 'Redux', 'Zustand', 'WatermelonDB', 'Supabase', 'Firebase', 'Express.js', 'Socket.io'],
  },
];

/** Career start = earliest role start (April 2022); years of experience are computed live from it. */
export const careerStart = earliestStart(experience);
export const yearsOfExperience = () => fullYearsSince(careerStart);

export type StoreLinks = { ios?: string; android?: string; web?: string };

export type Project = {
  slug: string;
  name: string;
  category: string;
  market: string;
  description: string;
  features: string[];
  tags: string[];
  links: StoreLinks;
  brand: string; // accent colour used for the glow behind the phone
  screens: number; // /projects/<slug>/1.webp … n.webp
};

export const projects: Project[] = [
  {
    slug: 'nextcut',
    name: 'NextCut',
    category: 'Barber booking',
    market: 'Romania',
    description:
      'The official booking app for NextCut barbershops. Customers browse services, pick their barber and location, and book an appointment in a few taps.',
    features: ['Services with duration & pricing', 'Choose barber and shop location', 'Book appointments in a few taps'],
    tags: ['React Native', 'Booking flow', 'REST APIs'],
    links: {
      ios: 'https://apps.apple.com/app/id6472449067',
      android: 'https://play.google.com/store/apps/details?id=mobi.barberly.nextcut&hl=en',
    },
    brand: '#b08968',
    screens: 3,
  },
  {
    slug: 'gridizen',
    name: 'Gridizen',
    category: 'Property management',
    market: 'United Kingdom',
    description:
      'A property management app that lets tenants monitor their tenancy from one place — rent, renewals, maintenance, community and landlord messaging.',
    features: ['Tenant dashboard with rent, wallet & renewals', 'Pay rent and report maintenance issues', 'Local community boards & direct landlord chat'],
    tags: ['React Native', 'Payments', 'OTA updates'],
    links: {
      ios: 'https://apps.apple.com/us/app/gridizen/id1488916712',
      android: 'https://play.google.com/store/apps/details?id=com.gridizen&hl=en',
    },
    brand: '#4caf50',
    screens: 4,
  },
  {
    slug: 'pickuppals',
    name: 'PickupPals',
    category: 'Sports & community',
    market: 'Canada',
    description:
      'A sports app for organising pick-up games — basketball, soccer, cricket and more. Find games near you, host your own and build your crew.',
    features: ['Find games near you on a live map', 'Create pick-up games for others to join', 'Connect with players & rate teammates'],
    tags: ['React Native', 'Maps & location', 'Social'],
    links: {
      ios: 'https://apps.apple.com/us/app/pickuppals/id1538221368',
      android: 'https://play.google.com/store/apps/details?id=com.pickuppals',
    },
    brand: '#e53935',
    screens: 4,
  },
  {
    slug: 'itmenaan',
    name: 'Itmenaan.pk',
    category: 'Marketplace',
    market: 'Pakistan',
    description:
      'An all-in-one e-commerce marketplace to buy and sell anything in Pakistan, available as a mobile app and on the web.',
    features: ['Buy & sell across vehicles, property, electronics and more', 'Real-time chat between buyers and sellers', 'Search listings by city and area'],
    tags: ['React Native', 'Real-time chat', 'Web app'],
    links: {
      android: 'https://play.google.com/store/apps/details?id=com.itmenaanpk',
      web: 'https://itmenaan.pk/',
    },
    brand: '#7b4bc4',
    screens: 3,
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'SQL', 'MQL', 'C#', 'C'] },
  {
    group: 'Frameworks & libraries',
    items: [
      'React Native', 'React.js', 'Remix', 'Expo', 'Redux', 'Zustand', 'TanStack Query', 'Reanimated', 'Unistyles',
      'Uniwind', 'WatermelonDB', 'Supabase', 'Firebase', 'Socket.io', 'Express.js', 'Jest',
    ],
  },
  { group: 'Practices', items: ['Functional programming', 'OOP', 'MVC', 'MVVM', 'Agile'] },
];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const screenSrc = (slug: string, n: number) => `/projects/${slug}/${n}.webp`;
export const iconSrc = (slug: string) => `/projects/${slug}/icon.webp`;
