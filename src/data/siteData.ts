export type RouteId = 'home' | 'on-track' | 'off-track';

export type HelmetPattern =
  | 'discoball'
  | 'dark-glitter'
  | 'porcelain'
  | 'japan'
  | 'fluro-blob'
  | 'gif-pixel'
  | 'dark-mode'
  | 'rookie-2019';

export interface HelmetItem {
  id: string;
  name: string;
  year: string;
  gp: string;
  finish: string;
  pattern: HelmetPattern;
  baseColor: string;
  accentColor: string;
  secondaryColor: string;
  visorTint: string;
  story: string;
}

export interface CollagePhoto {
  id: string;
  location: string;
  year: string;
  alt: string;
  src: string;
  parallaxSpeed: number;
}

export interface RaceHighlight {
  series: string;
  gp: string;
  date: string;
  position: string;
  time: string;
}

export interface SeasonRecord {
  year: string;
  team: string;
  finish: string;
  podiums: number;
  wins: number;
}

export interface JuniorTitle {
  year: string;
  title: string;
  result: string;
}

export interface OffTrackProject {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  image: string;
}

export const HELMETS: HelmetItem[] = [
  {
    id: 'discoball-2025',
    name: 'Discoball',
    year: '2025',
    gp: 'Miami Grand Prix',
    finish: 'Chrome Mirror Mosaic',
    pattern: 'discoball',
    baseColor: '#d9dde2',
    accentColor: '#ffffff',
    secondaryColor: '#d2ff00',
    visorTint: '#1a232b',
    story:
      'Celebrating Lando’s breakthrough maiden F1 victory in Miami with a full reflective chrome-tile disco mosaic shell that catches stadium floodlights from every apex.'
  },
  {
    id: 'dark-glitter-2025',
    name: 'Dark Glitter',
    year: '2025',
    gp: 'Las Vegas / Night Races',
    finish: 'Obsidian Flake Metallic',
    pattern: 'dark-glitter',
    baseColor: '#141614',
    accentColor: '#d2ff00',
    secondaryColor: '#7b8a3b',
    visorTint: '#25330a',
    story:
      'Stealth carbon base suspended with micro-metallic lime flake and high-visibility fluro contour bands tuned for night-circuit television optics.'
  },
  {
    id: 'season-2025',
    name: 'Season Fluro',
    year: '2025',
    gp: 'Full World Championship',
    finish: 'Matte Fluro Yellow & Carbon',
    pattern: 'fluro-blob',
    baseColor: '#d2ff00',
    accentColor: '#111111',
    secondaryColor: '#282c20',
    visorTint: '#161b12',
    story:
      'The unmistakable LN signature blob topography in high-voltage fluorescent lime over raw weave matte carbon—instantly recognizable in the McLaren cockpit.'
  },
  {
    id: 'porcelain-2024',
    name: 'Porcelain',
    year: '2024',
    gp: 'Hungarian Grand Prix',
    finish: 'Hand-Painted Ceramic Gloss',
    pattern: 'porcelain',
    baseColor: '#f4f4ed',
    accentColor: '#2452a3',
    secondaryColor: '#d2ff00',
    visorTint: '#17253b',
    story:
      'Inspired by Herend Hungarian porcelain craftsmanship, pairing intricate cobalt-blue botanical brushwork with subtle LN4 geometric geometry.'
  },
  {
    id: 'japan-2024',
    name: 'Japan',
    year: '2024',
    gp: 'Japanese Grand Prix — Suzuka',
    finish: 'Satin Pearl & Crimson',
    pattern: 'japan',
    baseColor: '#f2eee6',
    accentColor: '#e23d4f',
    secondaryColor: '#191b18',
    visorTint: '#2c1518',
    story:
      'A Suzuka tribute merging clean Japanese minimalism, flowing topography contours, and crisp crimson accents around the crown.'
  },
  {
    id: 'gif-2024',
    name: 'GIF Edition',
    year: '2024',
    gp: 'Special Fan Design',
    finish: 'Digital Graphic Matte',
    pattern: 'gif-pixel',
    baseColor: '#1e211a',
    accentColor: '#d2ff00',
    secondaryColor: '#f4f4ed',
    visorTint: '#19290c',
    story:
      'Born out of internet culture and Quadrant creative direction—bold pixelated frame stripes and kinetic glitch iconography.'
  },
  {
    id: 'dark-mode-2024',
    name: 'Dark Mode',
    year: '2024',
    gp: 'Singapore Night Race',
    finish: 'Stealth Matte Carbon',
    pattern: 'dark-mode',
    baseColor: '#191b16',
    accentColor: '#8d9b44',
    secondaryColor: '#d2ff00',
    visorTint: '#0e110c',
    story:
      'Tonal olive-graphite and exposed carbon fiber with razor-thin neon lime pinstripe contours engineered for Marina Bay.'
  },
  {
    id: 'season-2019',
    name: 'Rookie Season',
    year: '2019',
    gp: 'F1 Debut — Australia',
    finish: 'Gloss Fluro & Cobalt',
    pattern: 'rookie-2019',
    baseColor: '#d2ff00',
    accentColor: '#0047ff',
    secondaryColor: '#111111',
    visorTint: '#0c1b44',
    story:
      'Where the Formula 1 chapter began in Melbourne 2019: sharp angular cobalt geometry cutting across Lando’s signature neon yellow.'
  }
];

export const COLLAGE_PHOTOS: CollagePhoto[] = [
  {
    id: 'qatar-24',
    location: 'Qatar',
    year: '2024',
    alt: 'Formula 1 night racing under Lusail floodlights',
    src: 'https://images.unsplash.com/photo-1541447271487-09612b3f49f7?auto=format&fit=crop&w=1000&q=80',
    parallaxSpeed: -36
  },
  {
    id: 'miami-24',
    location: 'Miami GP',
    year: '2024',
    alt: 'Trackside speed blur on race weekend',
    src: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1000&q=80',
    parallaxSpeed: 28
  },
  {
    id: 'britain-25',
    location: 'Britain',
    year: '2025',
    alt: 'Silverstone home Grand Prix energy',
    src: 'https://images.unsplash.com/photo-1532906619279-a4b7267faa66?auto=format&fit=crop&w=1000&q=80',
    parallaxSpeed: -48
  },
  {
    id: 'monaco-23',
    location: 'Monaco',
    year: '2023',
    alt: 'Harbor and tight street circuit atmosphere',
    src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80',
    parallaxSpeed: 22
  },
  {
    id: 'us-24',
    location: 'US GP',
    year: '2024',
    alt: 'High-contrast paddock and apex perspective',
    src: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1000&q=80',
    parallaxSpeed: -26
  }
];

export const CAREER_KPIS = [
  { value: '49+', label: 'Formula 1 Podiums' },
  { value: '13+', label: 'Formula 1 Wins' },
  { value: '19+', label: 'Pole Positions' },
  { value: '18+', label: 'Fastest Laps' },
  { value: '2019', label: 'McLaren F1 Debut' }
];

export const F1_SEASONS: SeasonRecord[] = [
  { year: '2026', team: 'McLaren Formula 1 Team', finish: 'Top Contender', podiums: 8, wins: 3 },
  { year: '2025', team: 'McLaren Formula 1 Team', finish: '1st — World Champion', podiums: 16, wins: 7 },
  { year: '2024', team: 'McLaren Formula 1 Team', finish: '2nd', podiums: 13, wins: 4 },
  { year: '2023', team: 'McLaren Formula 1 Team', finish: '6th', podiums: 7, wins: 0 },
  { year: '2022', team: 'McLaren Formula 1 Team', finish: '7th', podiums: 1, wins: 0 },
  { year: '2021', team: 'McLaren Formula 1 Team', finish: '6th', podiums: 4, wins: 0 },
  { year: '2020', team: 'McLaren Formula 1 Team', finish: '9th', podiums: 1, wins: 0 },
  { year: '2019', team: 'McLaren Formula 1 Team', finish: '11th', podiums: 0, wins: 0 }
];

export const RESULT_HIGHLIGHTS: RaceHighlight[] = [
  { series: 'F1', gp: 'São Paulo Grand Prix (Brazil)', date: '8 Nov 2026', position: '1st', time: '1:35:23.504' },
  { series: 'F1', gp: 'Dutch Grand Prix (Zandvoort)', date: '23 Aug 2026', position: '1st', time: '2:04:44.859' },
  { series: 'F1', gp: 'Hungarian Grand Prix', date: '26 Jul 2026', position: '1st', time: '1:39:56.180' },
  { series: 'F1', gp: 'São Paulo Grand Prix (Brazil)', date: '9 Nov 2025', position: '1st', time: '1:32:01.596' },
  { series: 'F1', gp: 'British Grand Prix (Silverstone)', date: '6 Jul 2025', position: '1st', time: '1:37:15.735' },
  { series: 'F1', gp: 'Monaco Grand Prix', date: '25 May 2025', position: '1st', time: '1:40:33.843' },
  { series: 'F1', gp: 'Australian Grand Prix', date: '16 Mar 2025', position: '1st', time: '1:42:06.304' },
  { series: 'F1', gp: 'Abu Dhabi Grand Prix', date: '8 Dec 2024', position: '1st', time: '1:26:33.291' },
  { series: 'F1', gp: 'Singapore Grand Prix', date: '22 Sep 2024', position: '1st', time: '1:40:52.571' },
  { series: 'F1', gp: 'Miami Grand Prix (Maiden Win)', date: '5 May 2024', position: '1st', time: '1:30:49.876' }
];

export const JUNIOR_TITLES: JuniorTitle[] = [
  { year: '2018', title: 'FIA Formula 2 Championship', result: '2nd Place' },
  { year: '2017', title: 'FIA Formula 3 European Championship', result: 'Champion' },
  { year: '2016', title: 'Formula Renault 2.0 Eurocup & NEC', result: 'Double Champion' },
  { year: '2016', title: 'Toyota Racing Series', result: 'Champion' },
  { year: '2015', title: 'MSA Formula (British F4)', result: 'Champion' },
  { year: '2014', title: 'CIK-FIA World Karting Championship (KF)', result: 'World Champion' },
  { year: '2013', title: 'WSK Euro Series & Karting KFJ', result: 'Champion' }
];

export const OFF_TRACK_PROJECTS: OffTrackProject[] = [
  {
    id: 'lando-jpg',
    category: 'Photography & Film',
    title: 'Follow lando.jpg',
    subtitle: '35mm analog & paddock visual diary',
    period: 'Ongoing',
    description:
      'Behind the visor and away from the media pen—capturing race weekends, travel architecture, and quiet paddock moments through film photography and visual storytelling.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'padel-tennis',
    category: 'Competitive Sport',
    title: 'Padel Tennis',
    subtitle: 'High-tempo reaction training off the circuit',
    period: '2021 — Current',
    description:
      'Sharpening peripheral reflexes, footwork, and competitive edge between Grands Prix on padel courts from Monaco to London.',
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'lego-brick',
    category: 'Art & Collaboration',
    title: 'LEGO: Art of the Brick',
    subtitle: 'With Nathan Sawaya',
    period: 'Special Collaboration',
    description:
      'Transforming motorsport design language and iconic helmet silhouettes into full-scale tactile sculptures celebrating playful engineering.',
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'golf-green',
    category: 'Precision & Focus',
    title: 'Mastering the Green',
    subtitle: 'Patience, rhythm, and mental reset',
    period: '2006 — Current',
    description:
      'Trading 330 km/h braking zones for quiet fairways—golf provides the mental clarity and precision balance across a 24-race global calendar.',
    image: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=1000&q=80'
  }
];

export const SOCIAL_CARDS = [
  {
    platform: 'Instagram',
    handle: '@landonorris',
    caption: 'Under the lights. Always bringing the fight.',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
    url: 'https://instagram.com/landonorris'
  },
  {
    platform: 'lando.jpg',
    handle: '@lando.jpg',
    caption: '35mm roll from trackside & travel days.',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80',
    url: 'https://instagram.com/lando.jpg'
  },
  {
    platform: 'YouTube',
    handle: 'Lando Norris',
    caption: 'Helmet reveals, race vlogs & Quadrant drops.',
    image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=80',
    url: 'https://youtube.com/@LandoNorris'
  },
  {
    platform: 'TikTok',
    handle: '@landonorris',
    caption: 'Paddock energy, quick cuts & race weekend clips.',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80',
    url: 'https://tiktok.com/@landonorris'
  }
];

export const PARTNERS = [
  { name: 'McLaren', role: 'Formula 1 Team' },
  { name: 'Hilton', role: 'Hospitality Partner' },
  { name: 'Quadrant', role: 'Gaming & Apparel' },
  { name: 'Bell Helmets', role: 'Head Protection' },
  { name: 'Monster Energy', role: 'Energy Partner' },
  { name: 'LN Racing Kart', role: 'Karting Chassis' }
];
