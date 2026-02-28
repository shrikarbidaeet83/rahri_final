/**
 * Amenities - Icons grid showing project amenities
 * Icons are matched by icon key, then by name keywords, then fall back to default
 */

import type { Amenity } from '@/types/property';

interface AmenitiesProps {
  amenities: Amenity[];
}

const isImageLikeIcon = (icon: string) =>
  /^(https?:\/\/|\/|data:image\/|blob:)/i.test(icon);

const iconMap: Record<string, React.ReactNode> = {
  pool: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2 9c1.5 0 3-1.5 4.5-1.5S9.5 9 11 9s3-1.5 4.5-1.5S18.5 9 20 9M2 15c1.5 0 3-1.5 4.5-1.5S9.5 15 11 15s3-1.5 4.5-1.5S18.5 15 20 15M7 3l3 3m4-3-3 3" />
    </svg>
  ),
  gym: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 9h2v6h-2zm13 0h2v6h-2zm-11 1.5H18m-13.5 3H18M2 10.5h2.5m17 0H19m-16.5 3H5m14 0h1.5" />
    </svg>
  ),
  club: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
    </svg>
  ),
  playground: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5A2.25 2.25 0 0012.75 4.5h-1.5A2.25 2.25 0 009 6.75v1.5m6 0c0 1.209-.98 2.25-2.25 2.25S10.5 9.459 10.5 8.25m4.5 0H9m-3 6l-.75 3h13.5L18 14.25" />
    </svg>
  ),
  parking: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
    </svg>
  ),
  security: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
  power: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  ),
  garden: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c0 0-4 4-4 9a4 4 0 008 0c0-5-4-9-4-9zM12 12v9m-3-3c1 1 2 1.5 3 1.5s2-.5 3-1.5" />
    </svg>
  ),
  lawn: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c0 0-4 4-4 9a4 4 0 008 0c0-5-4-9-4-9zM12 12v9m-3-3c1 1 2 1.5 3 1.5s2-.5 3-1.5" />
    </svg>
  ),
  jogging: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM6.75 9.75l3-2.25 2.25 3 3-1.5 2.25 3.75M9 15.75l-1.5 4.5m9-9l1.5 4.5M3 21h18" />
    </svg>
  ),
  sports: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.175-1.117-1.234A48.966 48.966 0 0012 15c-2.144 0-4.262.184-6.383.541C4.753 15.8 4.5 16.37 4.5 16.875V18.75m12 0h.008v.008h-.008V18.75zm-12 0h.008v.008H4.5V18.75zM12 3v3m0 0l-2-2m2 2l2-2" />
    </svg>
  ),
  amphitheatre: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-3.75.125v-.375c0-.621.504-1.125 1.125-1.125h16.5c.621 0 1.125.504 1.125 1.125v.375m0 0a1.125 1.125 0 01-1.125 1.125H3.375a1.125 1.125 0 01-1.125-1.125m20.25 0v-3.75A1.125 1.125 0 0021.375 14.25h-1.5c-.621 0-1.125.504-1.125 1.125V18.5m-13.5-4.25h.008v.008H5.25V14.25zm0 0V11.25m13.5 3V11.25M9 8.25l3-3 3 3M12 5.25V12" />
    </svg>
  ),
  hall: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 7.125C2.25 6.504 2.754 6 3.375 6h6c.621 0 1.125.504 1.125 1.125v3.75c0 .621-.504 1.125-1.125 1.125h-6a1.125 1.125 0 01-1.125-1.125v-3.75zM14.25 8.625c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v8.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 01-1.125-1.125v-8.25zM3.75 16.125c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 01-1.125-1.125v-2.25z" />
    </svg>
  ),
  senior: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
    </svg>
  ),
  yoga: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
    </svg>
  ),
  games: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 01-.657.643 48.39 48.39 0 01-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 01-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 00-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 01-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 00.657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 01-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.4.604-.4.959v0c0 .333.277.599.61.58a48.1 48.1 0 005.427-.63 48.05 48.05 0 00.582-4.717.532.532 0 00-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.959.401v0a.656.656 0 00.658-.663 48.422 48.422 0 00-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 01-.61-.58v0z" />
    </svg>
  ),
  lift: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5L7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />
    </svg>
  ),
  cctv: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
    </svg>
  ),
  ev: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75zM13.5 3.75a16.5 16.5 0 010 0" />
    </svg>
  ),
  library: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
  ),
  spa: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 01-1.161.886l-.143.048a1.107 1.107 0 00-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 01-1.652.928l-.679-.906a1.125 1.125 0 00-1.906.172L4.5 15.75l-.612.153M12.75 3.031a9 9 0 00-8.862 12.872M12.75 3.031a9 9 0 016.69 14.036m0 0l-.177-.529A2.249 2.249 0 0017.5 15.75H4.5" />
    </svg>
  ),
  badminton: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 010 1.972l-11.54 6.347a1.125 1.125 0 01-1.667-.986V5.653z" />
    </svg>
  ),
  tennis: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 9.75c0 2.25 1.5 4.5 3 5.25 1.5-.75 3-3 3-5.25M9 14.25c0-2.25 1.5-4.5 3-5.25 1.5.75 3 3 3 5.25" />
    </svg>
  ),
  basketball: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0zM3.6 9h16.8M3.6 15h16.8M12 3.6c-1.8 2.4-2.4 5.4-2.4 8.4s.6 6 2.4 8.4M12 3.6c1.8 2.4 2.4 5.4 2.4 8.4s-.6 6-2.4 8.4" />
    </svg>
  ),
  rooftop: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
    </svg>
  ),
  party: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
    </svg>
  ),
  gazebo: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5M12 3L3.75 9h16.5L12 3zm0 0v18" />
    </svg>
  ),
  temple: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 0L9 7h6l-3-2zM6 7v13h12V7M9 12h6m-6 4h6M9 20h6" />
    </svg>
  ),
  cricket: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 4.5l14.25 14.25M5.25 4.5L3 6.75l14.25 14.25 2.25-2.25M5.25 4.5L7.5 2.25 21.75 16.5 19.5 18.75M12 12l-1.5 1.5" />
    </svg>
  ),
  wifi: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" />
    </svg>
  ),
  intercom: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  ),
};

// Name-based keyword matching fallback
const NAME_KEYWORDS: [string[], string][] = [
  [['pool', 'swim'], 'pool'],
  [['gym', 'fitness', 'workout'], 'gym'],
  [['club'], 'club'],
  [['play', 'child', 'kid'], 'playground'],
  [['parking', 'car park', 'garage'], 'parking'],
  [['secur', 'guard', 'cctv', 'surveillance', 'camera'], 'cctv'],
  [['power', 'backup', 'generator'], 'power'],
  [['garden', 'lawn', 'green', 'landscape', 'park'], 'garden'],
  [['jog', 'run', 'walk', 'track'], 'jogging'],
  [['sport', 'court', 'field'], 'sports'],
  [['amphi', 'theatre', 'open air'], 'amphitheatre'],
  [['hall', 'multipurpose', 'multi-purpose', 'banquet'], 'hall'],
  [['senior', 'elder', 'old age'], 'senior'],
  [['yoga', 'meditat', 'wellness'], 'yoga'],
  [['game', 'indoor', 'recreation'], 'games'],
  [['lift', 'elev', 'escalat'], 'lift'],
  [['ev', 'electric', 'charg'], 'ev'],
  [['librar', 'book', 'reading'], 'library'],
  [['spa', 'sauna', 'steam'], 'spa'],
  [['badminton', 'shuttle'], 'badminton'],
  [['tennis'], 'tennis'],
  [['basket'], 'basketball'],
  [['rooftop', 'terrace', 'sky'], 'rooftop'],
  [['party', 'celebrat', 'function'], 'party'],
  [['gazebo', 'pergola'], 'gazebo'],
  [['temple', 'prayer', 'mandir', 'pooja', 'puja'], 'temple'],
  [['cricket', 'pitch'], 'cricket'],
  [['wifi', 'internet', 'broadband'], 'wifi'],
  [['intercom', 'vide door', 'video entry'], 'intercom'],
  [['security', 'guard', '24/7'], 'security'],
];

function resolveIcon (name: string, iconKey: string): React.ReactNode {
  // 1. Direct key match
  if (iconKey && iconKey !== 'default' && iconMap[iconKey]) {
    return iconMap[iconKey];
  }
  // 2. Name-based keyword fallback
  const lower = name.toLowerCase();
  for (const [keywords, key] of NAME_KEYWORDS) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return iconMap[key] ?? null;
    }
  }
  return null;
}

const defaultIcon = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

export default function Amenities ({ amenities }: AmenitiesProps) {
  if (!amenities?.length) return null;

  return (
    <section className="py-8">
      <h3
        className="type-h3 text-gray-900 mb-6"
        style={{ fontFamily: 'var(--font-playfair)' }}
      >
        Amenities
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {amenities.map((item, idx) => (
          <div
            key={item.id ?? idx}
            className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100 hover:border-(--color-secondary) hover:bg-(--color-secondary-soft) transition-colors"
          >
            <span className="text-(--color-secondary) shrink-0">
              {isImageLikeIcon(item.icon) ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.icon} alt={`${item.name} icon`} className="w-6 h-6 object-contain" />
              ) : (
                resolveIcon(item.name, item.icon) ?? defaultIcon
              )}
            </span>
            <span className="text-sm font-medium text-gray-700 text-left">{item.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
