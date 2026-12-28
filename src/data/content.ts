import type { BilingualText, PackageCategory } from './packages';

export interface WeatherRegion {
  id: string;
  name: BilingualText;
  temp: number;
  condition: BilingualText;
  conditionIcon: 'sun' | 'cloud-sun' | 'wind';
  hourly: { time: string; temp: number; icon: 'sun' | 'cloud-sun' | 'moon' }[];
}

export const sumbaWeatherRegions: WeatherRegion[] = [
  {
    id: 'sumba-timur',
    name: { id: 'Sumba Timur', en: 'East Sumba' },
    temp: 30,
    condition: { id: 'Cerah', en: 'Sunny' },
    conditionIcon: 'sun',
    hourly: [
      { time: 'Now', temp: 30, icon: 'sun' },
      { time: '12PM', temp: 31, icon: 'sun' },
      { time: '3PM', temp: 29, icon: 'cloud-sun' },
      { time: '6PM', temp: 27, icon: 'cloud-sun' },
      { time: '9PM', temp: 25, icon: 'moon' },
    ],
  },
  {
    id: 'sumba-barat',
    name: { id: 'Sumba Barat', en: 'West Sumba' },
    temp: 28,
    condition: { id: 'Cerah Berawan', en: 'Partly Cloudy' },
    conditionIcon: 'cloud-sun',
    hourly: [
      { time: 'Now', temp: 28, icon: 'cloud-sun' },
      { time: '12PM', temp: 29, icon: 'sun' },
      { time: '3PM', temp: 28, icon: 'cloud-sun' },
      { time: '6PM', temp: 26, icon: 'cloud-sun' },
      { time: '9PM', temp: 24, icon: 'moon' },
    ],
  },
  {
    id: 'sumba-barat-daya',
    name: { id: 'Sumba Barat Daya', en: 'Southwest Sumba' },
    temp: 29,
    condition: { id: 'Berangin Sejuk', en: 'Warm Breeze' },
    conditionIcon: 'wind',
    hourly: [
      { time: 'Now', temp: 29, icon: 'sun' },
      { time: '12PM', temp: 30, icon: 'cloud-sun' },
      { time: '3PM', temp: 29, icon: 'cloud-sun' },
      { time: '6PM', temp: 27, icon: 'cloud-sun' },
      { time: '9PM', temp: 25, icon: 'moon' },
    ],
  },
];

export interface GalleryItem {
  id: string;
  image: string;
  title: BilingualText;
  location: BilingualText;
  category: Exclude<PackageCategory, 'service'> | 'service';
  packageSlug: string;
  aspect?: 'tall' | 'wide' | 'square';
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-1',
    image: '/images/wairinding-savana.jpg',
    title: { id: 'Golden Hour Bukit Wairinding', en: 'Wairinding Hills Golden Hour' },
    location: { id: 'Sumba Timur', en: 'East Sumba' },
    category: 'savanna',
    packageSlug: 'bukit-wairinding',
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    image: '/images/tanggedu-waterfall.jpg',
    title: { id: 'Ngarai Biru Air Terjun Tanggedu', en: 'Turquoise Canyon of Tanggedu' },
    location: { id: 'Sumba Timur', en: 'East Sumba' },
    category: 'waterfall',
    packageSlug: 'air-terjun-tanggedu',
    aspect: 'square',
  },
  {
    id: 'gal-3',
    image: '/images/walakiri-sunset.jpg',
    title: { id: 'Bakau Menari Pantai Walakiri', en: 'Walakiri Dancing Mangroves' },
    location: { id: 'Sumba Timur', en: 'East Sumba' },
    category: 'beach',
    packageSlug: 'pantai-walakiri-sunset',
    aspect: 'wide',
  },
  {
    id: 'gal-4',
    image: '/images/ratenggaro-village.jpg',
    title: { id: 'Menara Adat Kampung Ratenggaro', en: 'Ratenggaro High-Peaked Roofs' },
    location: { id: 'Sumba Barat Daya', en: 'Southwest Sumba' },
    category: 'culture',
    packageSlug: 'kampung-adat-ratenggaro',
    aspect: 'square',
  },
  {
    id: 'gal-5',
    image: '/images/weekuri-lagoon.jpg',
    title: { id: 'Air Sebening Kaca Danau Weekuri', en: 'Crystal Waters of Weekuri Lagoon' },
    location: { id: 'Sumba Barat Daya', en: 'Southwest Sumba' },
    category: 'beach',
    packageSlug: 'pantai-bawana-weekuri',
    aspect: 'square',
  },
  {
    id: 'gal-6',
    image: '/images/lapopu-waterfall.jpg',
    title: { id: 'Undakan Zamrud Air Terjun Lapopu', en: 'Emerald Cascades of Lapopu' },
    location: { id: 'Sumba Barat', en: 'West Sumba' },
    category: 'waterfall',
    packageSlug: 'air-terjun-lapopu',
    aspect: 'square',
  },
  {
    id: 'gal-7',
    image: '/images/praijing-village.jpg',
    title: { id: 'Pagi Damai Kampung Praijing', en: 'Morning Light over Praijing' },
    location: { id: 'Sumba Barat', en: 'West Sumba' },
    category: 'culture',
    packageSlug: 'kampung-adat-praijing',
    aspect: 'square',
  },
  {
    id: 'gal-8',
    image: '/images/tanarara-savana.jpg',
    title: { id: 'Kuda Liar Savana Puru Kambera', en: 'Wild Horses of Puru Kambera' },
    location: { id: 'Sumba Timur', en: 'East Sumba' },
    category: 'savanna',
    packageSlug: 'savana-tanarara-puru-kambera',
    aspect: 'wide',
  },
  {
    id: 'gal-9',
    image: '/images/hero-sumba.jpg',
    title: { id: 'Tebing Pesisir Selatan Sumba', en: 'Southern Coastal Cliffs of Sumba' },
    location: { id: 'Sumba Barat Daya', en: 'Southwest Sumba' },
    category: 'beach',
    packageSlug: 'private-tour-sumba-5d4n',
    aspect: 'wide',
  },
  {
    id: 'gal-10',
    image: '/images/guide-photographer.jpg',
    title: { id: 'Sesi Foto Bersama Tim Lokal', en: 'On Trail with Local Guide & Photographer' },
    location: { id: 'Pulau Sumba', en: 'Sumba Island' },
    category: 'service',
    packageSlug: 'jasa-fotografer-trip-sumba',
    aspect: 'square',
  },
];

export interface Testimonial {
  id: string;
  name: string;
  origin: BilingualText;
  trip: BilingualText;
  rating: number;
  date: BilingualText;
  quote: BilingualText;
  avatarInitials: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Nadia Kusuma',
    origin: { id: 'Jakarta, Indonesia', en: 'Jakarta, Indonesia' },
    trip: { id: 'Open Trip Eksplor Sumba 4H3M', en: 'Sumba 4D3N Overland Open Trip' },
    rating: 5,
    date: { id: 'November 2026', en: 'November 2026' },
    quote: {
      id: 'Awalnya ragu berangkat solo, tapi tim Zona Sumba super hangat dan terorganisir! Dari Weekuri sampai sunset Walakiri semuanya pas banget jam cahayanya, dan foto drone-nya bikin merinding bagusnya.',
      en: 'I joined solo and felt right at home! Zona Sumba timed every stop—from Weekuri to Walakiri sunset—perfectly, and the included drone shots exceeded every expectation.',
    },
    avatarInitials: 'NK',
    avatar: '/images/avatars/traveler-1.svg',
  },
  {
    id: 'rev-2',
    name: 'Lucas & Hannah Meyer',
    origin: { id: 'Zurich, Swiss', en: 'Zurich, Switzerland' },
    trip: { id: 'Private Tour Sumba Barat–Timur 5H4M', en: 'West-to-East Sumba 5D4N Private Tour' },
    rating: 5,
    date: { id: 'Oktober 2026', en: 'October 2026' },
    quote: {
      id: 'Pemandu lokal kami, Umbu Rian, menjelaskan budaya Marapu di Ratenggaro dan Praijing dengan penuh hormat. Komunikasi WhatsApp cepat, harga transparan dalam USD, dan perjalanan sangat nyaman.',
      en: 'Our native guide Umbu Rian shared Marapu heritage in Ratenggaro and Praijing with deep respect. Fast WhatsApp replies, transparent USD pricing, and effortless logistics.',
    },
    avatarInitials: 'LM',
    avatar: '/images/avatars/traveler-2.svg',
  },
  {
    id: 'rev-3',
    name: 'Dimas Pratama',
    origin: { id: 'Surabaya, Indonesia', en: 'Surabaya, Indonesia' },
    trip: { id: 'Jasa Fotografer & Air Terjun Tanggedu', en: 'Photographer Service & Tanggedu Waterfall' },
    rating: 5,
    date: { id: 'September 2026', en: 'September 2026' },
    quote: {
      id: 'Sewa jasa fotografer harian + guide lokal Zona Sumba untuk foto pre-wedding santai di Wairinding dan Tanggedu. Hasil edit warnanya hangat banget seperti majalah travel!',
      en: 'Hired Zona Sumba’s daily photographer and local guide for a relaxed couple shoot at Wairinding and Tanggedu. The warm color grading looked straight out of a travel magazine!',
    },
    avatarInitials: 'DP',
    avatar: '/images/avatars/traveler-3.svg',
  },
  {
    id: 'rev-4',
    name: 'Sarah Jenkins',
    origin: { id: 'Melbourne, Australia', en: 'Melbourne, Australia' },
    trip: { id: 'Jasa Guide Lokal Profesional Sumba', en: 'Certified Local Sumba Guide' },
    rating: 5,
    date: { id: 'Agustus 2026', en: 'August 2026' },
    quote: {
      id: 'Menjelajahi Sumba bersama pemandu asli daerah membuat pengalaman jauh lebih bermakna. Kami diajak ke warung kopi lokal dan spot sunset savana yang sepi wisatawan.',
      en: 'Traveling with a native Sumbanese guide made all the difference. We discovered peaceful sunset ridges and local coffee spots we would never have found on our own.',
    },
    avatarInitials: 'SJ',
    avatar: '/images/avatars/traveler-4.svg',
  },
  {
    id: 'rev-5',
    name: 'Raka & Tim Kreatif',
    origin: { id: 'Bandung, Indonesia', en: 'Bandung, Indonesia' },
    trip: { id: 'Private Group Tour 8 Orang', en: 'Private Group Tour (8 Guests)' },
    rating: 5,
    date: { id: 'Juli 2026', en: 'July 2026' },
    quote: {
      id: 'Booking untuk rombongan 8 orang lewat WhatsApp sangat mudah. Mobil lega, driver jago medan savana, dan semua itinerary tepat waktu tanpa terburu-buru.',
      en: 'Booking for our 8-person creative team over WhatsApp was effortless. Spacious vehicles, skilled savanna drivers, and an unhurried schedule.',
    },
    avatarInitials: 'RT',
    avatar: '/images/avatars/traveler-5.svg',
  },
  {
    id: 'rev-6',
    name: 'Kenji Takahashi',
    origin: { id: 'Tokyo, Jepang', en: 'Tokyo, Japan' },
    trip: { id: 'Air Terjun Lapopu & Kampung Praijing', en: 'Lapopu Waterfall & Praijing Village' },
    rating: 5,
    date: { id: 'Juni 2026', en: 'June 2026' },
    quote: {
      id: 'Air terjun Lapopu sangat magis dan warga Kampung Praijing begitu ramah. Terima kasih Zona Sumba telah menjaga detail kecil selama perjalanan saya.',
      en: 'Lapopu Waterfall was magical and the artisans in Praijing were so welcoming. Thank you Zona Sumba for taking care of every small detail.',
    },
    avatarInitials: 'KT',
    avatar: '/images/avatars/traveler-6.svg',
  },
];

export interface GuideProfile {
  id: string;
  name: string;
  role: BilingualText;
  category: 'guide' | 'photographer';
  avatar: string;
  base: string;
  experienceYears: number;
  tripsCompleted: number;
  languages: string[];
  specialties: BilingualText[];
  bio: BilingualText;
  greeting?: BilingualText;
  dailyRateIdr: number;
  rating: number;
}

export const guideProfiles: GuideProfile[] = [
  {
    id: 'guide-umbu-ridho',
    name: 'Umbu Ridho Sumba',
    role: { id: 'Senior Guide Sumba Timur & Photography Guide (HPI)', en: 'East Sumba Senior & Photography Guide (HPI)' },
    category: 'guide',
    avatar: '/images/avatars/guide-rian.svg',
    base: 'Waingapu, Sumba Timur',
    experienceYears: 8,
    tripsCompleted: 340,
    languages: ['Indonesia', 'English', 'Kambera'],
    specialties: [
      { id: 'Spot Foto Wairinding & Walakiri', en: 'Wairinding & Walakiri Photo Spots' },
      { id: 'Overland Barat–Timur', en: 'West–East Overland' },
      { id: 'Sejarah Kerajaan Sumba', en: 'Sumba Royal History' },
    ],
    bio: {
      id: 'Putra daerah asli Waingapu berpengalaman 8 tahun memandu traveler nasional & internasional. Sangat menguasai spot foto rahasia Bukit Wairinding, Savana Puru Kambera, & Pantai Walakiri.',
      en: 'Native Waingapu guide with 8 years leading domestic & international trips—mastering secret sunrise/sunset angles across Wairinding, Puru Kambera, and Walakiri.',
    },
    greeting: {
      id: 'Tabe Kaka! Siap mengantar Kaka menjelajahi keindahan alam keemasan Sumba Timur & memotret momen terbaik!',
      en: 'Tabe Kaka! Ready to guide you through golden East Sumba savannas and capture unforgettable frames!',
    },
    dailyRateIdr: 550000,
    rating: 5.0,
  },
  {
    id: 'guide-ratu-kaka',
    name: 'Ratu Kaka Sumba',
    role: { id: 'Spesialis Budaya Marapu & Guide Pasola Sumba Barat', en: 'Marapu Culture & West Sumba Pasola Guide' },
    category: 'guide',
    avatar: '/images/avatars/guide-clarissa.svg',
    base: 'Tambolaka, Sumba Barat Daya',
    experienceYears: 7,
    tripsCompleted: 290,
    languages: ['Indonesia', 'English', 'Wewewa/Kodi'],
    specialties: [
      { id: 'Budaya Marapu & Festival Pasola', en: 'Marapu Heritage & Pasola' },
      { id: 'Kampung Ratenggaro & Prai-iing', en: 'Ratenggaro & Praijing Villages' },
      { id: 'Koordinasi Offroad 4x4', en: '4x4 Offroad Coordination' },
    ],
    bio: {
      id: 'Tokoh muda pegiat budaya di Sumba Barat Daya. Ahli narasi seputar ritual Pasola, Kampung Adat Ratenggaro, keunikan kuburan megalitikum, serta ramah untuk solo female & keluarga.',
      en: 'Cultural ambassador in Southwest Sumba specializing in Pasola traditions, Ratenggaro megalithic history, and warm solo-female & family hosting.',
    },
    greeting: {
      id: 'Kalete Kaka! Mari kenali kehangatan adat istiadat, tarian tradisional, dan pesona pesisir Sumba Barat bersama saya.',
      en: 'Kalete Kaka! Come discover warm Marapu traditions and pristine Southwest Sumba coastlines with me.',
    },
    dailyRateIdr: 550000,
    rating: 4.9,
  },
  {
    id: 'guide-mama-martha',
    name: 'Mama Martha Prailiu',
    role: { id: 'Pemandu Kuliner, Tenun Ikat & Kerajinan Asli Sumba', en: 'Culinary, Natural-Dye Ikat & Craft Host' },
    category: 'guide',
    avatar: '/images/avatars/guide-nadia.svg',
    base: 'Prailiu, Waingapu, Sumba Timur',
    experienceYears: 10,
    tripsCompleted: 210,
    languages: ['Indonesia', 'Kambera'],
    specialties: [
      { id: 'Workshop Tenun Pewarna Alami', en: 'Natural-Dye Ikat Workshops' },
      { id: 'Kuliner Asli Manggulu & Sup Sumba', en: 'Manggulu & Sumba Culinary' },
      { id: 'Ramah Keluarga & Anak', en: 'Family & Kids Friendly' },
    ],
    bio: {
      id: 'Pengrajin tenun ikat senior di Prailiu yang ramah. Siap mengajak wisatawan mencicipi kuliner khas Sumba seperti Manggulu, Sup Ayam Kampung Sumba, serta belajar langsung menenun kain.',
      en: 'Senior ikat weaver in Prailiu welcoming guests to taste authentic Manggulu treats, local Sumba cuisine, and hands-on natural-dye weaving.',
    },
    greeting: {
      id: 'Mawa Kaka sayang! Mari mampir ke sanggar tenun Prailiu dan cicipi masakan khas Sumba buatan warga lokal!',
      en: 'Mawa! Welcome to our Prailiu weaving studio to experience authentic Sumba crafts and home-cooked flavors!',
    },
    dailyRateIdr: 550000,
    rating: 4.9,
  },
  {
    id: 'guide-yohan',
    name: 'Yohanes "Yohan" Lali',
    role: { id: 'Pemandu Petualangan Air Terjun, Laguna & Drone', en: 'Waterfall, Lagoon Safety Guide & Drone Pilot' },
    category: 'photographer',
    avatar: '/images/avatars/guide-lukas.svg',
    base: 'Tambolaka, Sumba Barat Daya',
    experienceYears: 8,
    tripsCompleted: 310,
    languages: ['Indonesia', 'English', 'Kodi'],
    specialties: [
      { id: 'Safety Swimming Wekuri & Tanggedu', en: 'Weekuri & Tanggedu Swim Safety' },
      { id: 'Trekking Lapopu & Matayangu', en: 'Lapopu & Matayangu Treks' },
      { id: 'Drone 4K Aerial Operator', en: '4K Aerial Drone Operator' },
    ],
    bio: {
      id: 'Instruktur renang, penjelajah air terjun Sumba, dan pilot drone. Sangat terampil mendampingi keselamatan berenang di Danau Wekuri, Tanggedu, Lapopu, serta mengabadikan rekaman udara.',
      en: 'Swim safety instructor, waterfall tracker, and drone pilot guiding adventures across Weekuri Lagoon, Tanggedu, Matayangu, and Lapopu.',
    },
    greeting: {
      id: 'Salam Petualang Kaka! Siap menemani Kaka melompat ke air pirus Wekuri dan menyusuri sungai jernih Sumba!',
      en: 'Greetings Explorer! Ready to guide your leap into crystal Weekuri waters and emerald Sumba waterfalls!',
    },
    dailyRateIdr: 1450000,
    rating: 5.0,
  },
  {
    id: 'guide-arga',
    name: 'Arga Mahendra',
    role: { id: 'Lead Fotografer Editorial & Pilot Drone 4K', en: 'Lead Editorial Photographer & 4K Drone Pilot' },
    category: 'photographer',
    avatar: '/images/avatars/guide-arga.svg',
    base: 'Waingapu, Sumba Timur',
    experienceYears: 7,
    tripsCompleted: 310,
    languages: ['Indonesia', 'English'],
    specialties: [
      { id: 'DJI Mavic 4K Aerial', en: 'DJI Mavic 4K Aerial' },
      { id: 'Editorial Couple & Pre-Wedding', en: 'Editorial Couple & Portraits' },
      { id: 'Color Grading Hangat 24 Jam', en: '24h Warm Editorial Editing' },
    ],
    bio: {
      id: 'Spesialis fotografi lanskap savana, siluet Walakiri, dan video Reels sinematik. Hafal arah matahari serta jam pasang surut terbaik sepanjang tahun di Pulau Sumba.',
      en: 'Specializes in golden-hour savanna portraits, Walakiri twilight reflections, and cinematic 4K Reels—mastering Sumba light and tides year-round.',
    },
    dailyRateIdr: 1450000,
    rating: 5.0,
  },
  {
    id: 'guide-dewa',
    name: 'Dewa Pratama',
    role: { id: 'Videografer Sinematik & Aftermovie Grup', en: 'Cinematic Videographer & Group Filmmaker' },
    category: 'photographer',
    avatar: '/images/avatars/guide-dewa.svg',
    base: 'Waingapu, Sumba Timur',
    experienceYears: 6,
    tripsCompleted: 175,
    languages: ['Indonesia', 'English'],
    specialties: [
      { id: 'Aftermovie Grup & Outing', en: 'Group & Corporate Aftermovies' },
      { id: 'Drone 4K & Slow-Motion', en: '4K Aerial & Slow-Motion' },
      { id: 'Dokumentasi Ekspedisi 7 Hari', en: 'Multi-Day Expedition Films' },
    ],
    bio: {
      id: 'Pilihan utama untuk dokumentasi rombongan, outing perusahaan, dan ekspedisi 4–7 hari melintasi Pulau Sumba dengan hasil video berstandar broadcast.',
      en: 'Go-to aerial filmmaker for group tours, corporate retreats, and 4–7 day cross-island Sumba expeditions.',
    },
    dailyRateIdr: 1450000,
    rating: 4.9,
  },
];

export const sumbaCultureTips = [
  {
    id: 'cult-1',
    title: { id: 'Etika Memasuki Kampung Adat (Uma Kelada)', en: 'Traditional Village Etiquette (Uma Kelada)' },
    description: {
      id: 'Selalu isi buku tamu dan berikan sumbangan sukarela (biasanya Rp 20.000 – Rp 50.000) di rumah Rato (Tetua Adat). Ucapkan salam hormat "Tabe" atau "Kalete" dan hindari menginjak kuburan batu megalitikum.',
      en: 'Always sign the guestbook and leave a voluntary preservation donation (IDR 20k–50k) at the Rato house. Greet warmly with "Tabe" or "Kalete" and never step on sacred megalithic tombs.',
    },
  },
  {
    id: 'cult-2',
    title: { id: 'Dua Musim Magis Pulau Sumba', en: 'Sumba’s Two Magical Seasons' },
    description: {
      id: 'Musim Hijau (Desember – April): padang rumput dan perbukitan serba hijau segar bak New Zealand dengan air terjun berdebit deras. Musim Keemasan (Mei – November): savana cokelat keemasan dramatis khas Afrika.',
      en: 'Green Season (Dec – Apr): lush emerald rolling hills like New Zealand with roaring waterfalls. Golden Season (May – Nov): sun-drenched amber savanna reminiscent of Africa.',
    },
  },
  {
    id: 'cult-3',
    title: { id: 'Makna Busana Adat & Tenun Ikat', en: 'Traditional Attire & Natural-Dye Ikat' },
    description: {
      id: 'Pria Sumba mengenakan Kain Hinggi, Kalumbu, & Parang Katopo di pinggang. Wanita mengenakan Hinggi Kombu/Lau, Tiara, & perhiasan Mamuli emas/perak yang melambangkan kemuliaan.',
      en: 'Sumbanese men wear Hinggi cloth, Kalumbu, and Katopo sword; women wear handwoven Lau/Hinggi Kombu, headpieces, and sacred Mamuli ornaments.',
    },
  },
  {
    id: 'cult-4',
    title: { id: 'Festival Pasola & Kuliner Lokal', en: 'Pasola Festival & Local Delicacies' },
    description: {
      id: 'Tradisi berkuda Pasola digelar sekitar Februari–Maret mengikuti kalender bulan purnama. Jangan lewatkan kudapan manis Manggulu dan kopi khas Sumba saat singgah di kampung.',
      en: 'The traditional Pasola horseback festival takes place around February–March by lunar calendar. Don’t miss sweet Manggulu treats and local Sumba coffee along the way.',
    },
  },
];

export const sumbaDictionary = [
  { word: '"Tabe" / "Kalete"', meaning: { id: 'Permisi / Salam Hormat', en: 'Excuse me / Warm Respectful Greeting' } },
  { word: '"Taragak"', meaning: { id: 'Terima Kasih Banyak', en: 'Thank You Very Much' } },
  { word: '"Mawa"', meaning: { id: 'Selamat Datang', en: 'Welcome' } },
  { word: '"Pama"', meaning: { id: 'Baik / Bagus Sekali', en: 'Good / Wonderful' } },
];

export const teamMembers = guideProfiles.slice(0, 3);

export interface PromoOffer {
  id: string;
  code: string;
  badge: BilingualText;
  title: BilingualText;
  description: BilingualText;
  validity: BilingualText;
}

export const promoOffers: PromoOffer[] = [
  {
    id: 'promo-1',
    code: 'SUMBAHEMAT10',
    badge: { id: 'DISKON 10%', en: '10% OFF' },
    title: { id: 'Promo Open Trip 4H3M Musim Hijau', en: 'Green Season 4D3N Open Trip Deal' },
    description: {
      id: 'Dapatkan potongan 10% untuk pendaftaran minimal 2 orang pada jadwal Open Trip Eksplor Sumba 4H3M.',
      en: 'Enjoy 10% off when booking 2+ seats on our signature 4D3N West-to-East Sumba Open Trip.',
    },
    validity: { id: 'Berlaku hingga 31 Mar 2027', en: 'Valid until 31 Mar 2027' },
  },
  {
    id: 'promo-2',
    code: 'FREEDRONE4PAX',
    badge: { id: 'BONUS DRONE', en: 'FREE DRONE' },
    title: { id: 'Gratis Sesi Foto Drone 4K untuk Grup', en: 'Complimentary 4K Drone Session for Groups' },
    description: {
      id: 'Pesan Private Tour minimal 4 peserta (2+ hari) dan klaim bonus 15 foto & 1 klip drone di Wairinding atau Walakiri.',
      en: 'Book a Private Tour for 4+ guests (2+ days) and receive 15 aerial shots + 1 drone clip at Wairinding or Walakiri.',
    },
    validity: { id: 'Tersedia untuk jadwal 2027', en: 'Available for 2027 departures' },
  },
  {
    id: 'promo-3',
    code: 'EARLYSUMBA27',
    badge: { id: 'EARLY BIRD', en: 'EARLY BIRD' },
    title: { id: 'Potongan Rp 350rb Booking 30 Hari Sebelumnya', en: 'Save $23 on 30-Day Early Bookings' },
    description: {
      id: 'Kunci jadwal Private Tour 5H4M lebih awal untuk memilih resort tepi pantai favorit dan hemat langsung.',
      en: 'Lock in your 5D4N Private Overland Tour 30 days ahead to secure preferred beachfront stays plus instant savings.',
    },
    validity: { id: 'Untuk keberangkatan 2027', en: 'For 2027 departures' },
  },
];

export interface TravelGuideArticle {
  id: string;
  slug: string;
  category: BilingualText;
  readTime: BilingualText;
  image: string;
  title: BilingualText;
  summary: BilingualText;
  tips: BilingualText[];
  recommendedPackageSlug: string;
}

export const travelGuideArticles: TravelGuideArticle[] = [
  {
    id: 'art-1',
    slug: 'musim-terbaik-sumba',
    category: { id: 'Waktu & Cuaca', en: 'Seasons & Weather' },
    readTime: { id: '4 menit baca', en: '4 min read' },
    image: '/images/wairinding-savana.jpg',
    title: {
      id: 'Kapan Waktu Terbaik ke Sumba? Savana Hijau Zamrud vs Savana Emas',
      en: 'Best Time to Visit Sumba: Emerald Green Hills vs Golden Savanna',
    },
    summary: {
      id: 'Pulau Sumba punya dua wajah memukau sepanjang tahun. Kenali perbedaan musim agar foto dan rencana trip Anda sesuai ekspektasi.',
      en: 'Sumba transforms dramatically across seasons. Learn when to catch lush emerald hills versus golden sunlit ridges.',
    },
    tips: [
      {
        id: 'Januari – April (Musim Hijau): Perbukitan Wairinding & Tanarara hijau zamrud subur, debit Air Terjun Tanggedu dan Lapopu paling megah.',
        en: 'January – April (Green Season): Wairinding & Tanarara turn lush emerald green and Tanggedu & Lapopu waterfalls flow at peak volume.',
      },
      {
        id: 'Mei – Oktober (Musim Emas): Langit biru cerah nyaris tanpa hujan, ideal untuk sunset Pantai Walakiri, Pantai Bawana, dan padang savana keemasan.',
        en: 'May – October (Golden Season): Crisp blue skies, minimal rain, dramatic golden savanna tones, and prime sunsets at Walakiri & Bawana.',
      },
      {
        id: 'Februari – Maret: Musim tradisi berkuda Pasola di Sumba Barat & Sumba Barat Daya (jadwal mengikuti kalender adat bulan purnama).',
        en: 'February – March: Traditional Pasola horseback festival season in West & Southwest Sumba (dates follow lunar customs).',
      },
    ],
    recommendedPackageSlug: 'open-trip-sumba-4d3n',
  },
  {
    id: 'art-2',
    slug: 'panduan-bandara-tmc-wgp',
    category: { id: 'Rute & Transportasi', en: 'Routes & Flights' },
    readTime: { id: '3 menit baca', en: '3 min read' },
    image: '/images/hero-sumba.jpg',
    title: {
      id: 'Strategi Tiket Pesawat: Mendarat di Tambolaka (TMC) & Pulang dari Waingapu (WGP)',
      en: 'Smart Flight Strategy: Fly Into Tambolaka (TMC) & Out of Waingapu (WGP)',
    },
    summary: {
      id: 'Hemat hingga 5 jam perjalanan darat dengan memilih pola penerbangan open-jaw lintas Barat ke Timur Pulau Sumba.',
      en: 'Save up to 5 hours of backtracking by booking an open-jaw flight route across West and East Sumba.',
    },
    tips: [
      {
        id: 'Sumba memiliki dua bandara utama: Tambolaka (TMC) di Sumba Barat Daya dan Umbu Mehang Kunda (WGP) di Waingapu, Sumba Timur.',
        en: 'Sumba has two main airports: Tambolaka (TMC) in Southwest Sumba and Waingapu (WGP) in East Sumba.',
      },
      {
        id: 'Untuk trip 4–5 hari, sangat disarankan datang lewat TMC lalu pulang lewat WGP (atau sebaliknya) agar tidak bolak-balik di jalur yang sama.',
        en: 'For 4–5 day trips, arrive via TMC and depart via WGP (or reverse) so every driving day reveals fresh scenery.',
      },
      {
        id: 'Transit umum dari Jakarta/Surabaya biasanya melalui Bali (DPS) atau Kupang (KOE) dengan penerbangan pagi.',
        en: 'Most flights connect smoothly via Bali (DPS) or Kupang (KOE)—morning arrivals maximize Day 1 exploration.',
      },
    ],
    recommendedPackageSlug: 'private-tour-sumba-5d4n',
  },
  {
    id: 'art-3',
    slug: 'etika-kampung-adat-marapu',
    category: { id: 'Budaya & Etika', en: 'Culture & Etiquette' },
    readTime: { id: '4 menit baca', en: '4 min read' },
    image: '/images/ratenggaro-village.jpg',
    title: {
      id: 'Etika Berkunjung ke Kampung Adat Ratenggaro, Praijing & Belanja Tenun Ikat',
      en: 'Cultural Etiquette for Ratenggaro, Praijing & Buying Authentic Ikat',
    },
    summary: {
      id: 'Panduan menghormati tradisi Marapu, tata cara memotret warga lokal, hingga tips membedakan kain tenun pewarna alam.',
      en: 'How to respectfully visit living Marapu villages, photograph residents with consent, and spot authentic natural-dye ikat.',
    },
    tips: [
      {
        id: 'Selalu mengisi buku tamu & memberikan donasi kebersihan adat di gerbang kampung; hindari duduk atau menginjak kubur batu megalitik.',
        en: 'Always sign the village guestbook with a preservation donation, and never climb or sit on sacred megalithic stone tombs.',
      },
      {
        id: 'Mintalah izin dengan senyum sebelum memotret tetua adat atau anak-anak; pemandu lokal Zona Sumba akan membantu komunikasi hangat.',
        en: 'Ask politely before photographing elders or children; your Zona Sumba local guide will happily bridge warm introductions.',
      },
      {
        id: 'Kain tenun pewarna alam (akar mengkudu & nila) memiliki aroma khas dan gradasi warna lembut; membeli langsung dari pengrajin membantu ekonomi desa.',
        en: 'Natural-dye ikat (noni root & indigo) features organic earthy tones—buying directly from village artisans sustains heritage craft.',
      },
    ],
    recommendedPackageSlug: 'kampung-adat-praijing',
  },
  {
    id: 'art-4',
    slug: 'packing-list-sumba',
    category: { id: 'Tips Persiapan', en: 'Packing & Prep' },
    readTime: { id: '3 menit baca', en: '3 min read' },
    image: '/images/tanggedu-waterfall.jpg',
    title: {
      id: 'Packing List Wajib Liburan ke Sumba: Sunblock, Sandal Gunung & Uang Tunai',
      en: 'Essential Sumba Packing List: Sun Protection, Reef Shoes & Cash Tips',
    },
    summary: {
      id: 'Hal-hal kecil yang sering terlupa namun sangat penting agar petualangan air terjun dan savana Anda tetap nyaman.',
      en: 'Small essentials travelers often overlook that make waterfall treks and sunset savanna walks effortless.',
    },
    tips: [
      {
        id: 'Bawa sandal gunung / water shoes anti-slip untuk trekking batu kapur Air Terjun Tanggedu dan jalur tebing Pantai Bawana.',
        en: 'Pack grippy hiking sandals or water shoes for Tanggedu limestone trails and the cliff descent to Bawana Beach.',
      },
      {
        id: 'Sinar matahari Sumba cukup terik: siapkan sunblock SPF 50+, topi, kacamata hitam, serta jaket tipis untuk angin sore di bukit savana.',
        en: 'Sumba sunshine is strong—bring SPF 50+ reef-safe sunscreen, sunglasses, a hat, and a light layer for breezy savanna sunsets.',
      },
      {
        id: 'Siapkan uang tunai secukupnya dari ATM di Waingapu/Tambolaka karena sebagian besar warung pesisir & galeri tenun belum menerima QRIS/kartu.',
        en: 'Withdraw sufficient IDR cash in Waingapu or Tambolaka, as remote coastal stalls and village weavers remain cash-only.',
      },
    ],
    recommendedPackageSlug: 'air-terjun-tanggedu',
  },
];

export const localPartners = [
  {
    id: 'pt-1',
    name: 'HPI Sumba Guides',
    tagline: { id: 'Asosiasi Pemandu Lokal', en: 'Local Guide Association' },
  },
  {
    id: 'pt-2',
    name: 'Tenun Prailiu Coop',
    tagline: { id: 'Koperasi Pengrajin Ikat', en: 'Artisan Ikat Collective' },
  },
  {
    id: 'pt-3',
    name: 'Kodi Coastal Stays',
    tagline: { id: 'Mitra Resort Sumba Barat', en: 'West Sumba Stay Partner' },
  },
  {
    id: 'pt-4',
    name: 'Waingapu Savanna Lodge',
    tagline: { id: 'Akomodasi Sumba Timur', en: 'East Sumba Boutique Stay' },
  },
  {
    id: 'pt-5',
    name: 'Sandalwood Fleet NTT',
    tagline: { id: 'Armada Overland AC', en: 'Overland AC Fleet' },
  },
  {
    id: 'pt-6',
    name: 'Marapu Heritage Care',
    tagline: { id: 'Wisata Budaya Lestari', en: 'Sustainable Culture' },
  },
];

export const bookingSteps = [
  {
    step: '01',
    title: { id: 'Pilih Paket & Tanggal', en: 'Pick Package & Dates' },
    desc: {
      id: 'Jelajahi destinasi, cek itinerary harian, lalu pilih tanggal berangkat–pulang & hitung estimasi biaya secara langsung.',
      en: 'Browse destinations, inspect daily itineraries, pick your trip dates, and calculate an instant IDR/USD estimate.',
    },
  },
  {
    step: '02',
    title: { id: 'Konsultasi via WhatsApp', en: 'Confirm on WhatsApp' },
    desc: {
      id: 'Klik Book — seluruh detail paket, tanggal, jumlah peserta, dan add-on otomatis terisi rapi tanpa perlu login.',
      en: 'Tap Book — your package, dates, pax count, and add-ons pre-fill automatically into WhatsApp with zero signup.',
    },
  },
  {
    step: '03',
    title: { id: 'Penjemputan & Jelajahi Sumba', en: 'Land & Explore Sumba' },
    desc: {
      id: 'Tim guide & fotografer asli Sumba kami menyambut langsung di Bandara TMC/WGP dan memandu perjalanan Anda.',
      en: 'Our native Sumba guide and photographer greet you right at TMC/WGP Airport for a seamless island adventure.',
    },
  },
];

export interface PolicyItem {
  id: string;
  title: BilingualText;
  points: BilingualText[];
}

export const policySections: PolicyItem[] = [
  {
    id: 'cancellation',
    title: { id: 'Kebijakan Pembatalan & Reschedule', en: 'Cancellation & Reschedule Policy' },
    points: [
      {
        id: 'Reschedule Gratis: Perubahan tanggal perjalanan dapat diajukan gratis minimal H-7 sebelum keberangkatan (menyesuaikan ketersediaan hotel & armada).',
        en: 'Free Reschedule: Date changes are complimentary when requested at least 7 days prior to departure (subject to hotel & vehicle availability).',
      },
      {
        id: 'Pembatalan H-14 atau lebih awal: Pengembalian dana 100% dari DP (dikurangi biaya admin transfer bank jika ada).',
        en: 'Cancellation 14+ days prior: 100% deposit refund (minus applicable bank transfer fees).',
      },
      {
        id: 'Pembatalan H-7 s.d. H-13: Pengembalian 50% dari DP atau dapat dialihkan menjadi kredit trip berlaku 6 bulan.',
        en: 'Cancellation 7–13 days prior: 50% deposit refund or 100% transferable travel credit valid for 6 months.',
      },
      {
        id: 'Force Majeure (Cuaca Ekstrem / Pembatalan Maskapai): Tim kami membantu penyesuaian jadwal atau pengalihan rute aman tanpa penalti layanan.',
        en: 'Force Majeure (Severe Weather / Airline Cancellation): Flexible re-routing or date credit with zero agency penalty.',
      },
    ],
  },
  {
    id: 'terms',
    title: { id: 'Syarat & Ketentuan Trip', en: 'Trip Terms & Conditions' },
    points: [
      {
        id: 'Seluruh harga pada website adalah estimasi transparan; konfirmasi ketersediaan, ketersediaan kamar, dan total final disepakati secara tertulis via WhatsApp.',
        en: 'Website rates are transparent estimates; final itinerary, room availability, and confirmed pricing are finalized in writing on WhatsApp.',
      },
      {
        id: 'Peserta wajib menjaga kelestarian alam, tidak membuang sampah sembarangan di savana/air terjun, dan menghormati adat setempat di kampung Marapu.',
        en: 'Travelers agree to leave no trace across savannas and waterfalls and to respect local Marapu village customs.',
      },
      {
        id: 'Urutan itinerary dapat disesuaikan secara fleksibel di lapangan demi keamanan, pasang surut Pantai Walakiri, serta kondisi cuaca terbaik.',
        en: 'Daily stop order may be flexibly optimized on-site for safety, Walakiri low-tide timings, and the best lighting conditions.',
      },
    ],
  },
];

export const legalEntityInfo = {
  companyName: 'PT Zona Sumba Nusantara (Placeholder Legalitas MVP)',
  nib: 'NIB: 1284009218472 (Dummy)',
  associations: {
    id: 'Mitra Pemandu Lokal HPI NTT & Jejaring Wisata Berkelanjutan Sumba',
    en: 'Local Guide Network (HPI NTT) & Sustainable Sumba Tourism Partner',
  },
  officeAddress: {
    id: 'Jl. Ahmad Yani No. 24, Waingapu, Sumba Timur & Cabang Tambolaka, Sumba Barat Daya, NTT',
    en: 'Jl. Ahmad Yani No. 24, Waingapu, East Sumba & Tambolaka Desk, Southwest Sumba, NTT',
  },
};

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export const faqItems: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      id: 'Kapan waktu terbaik berkunjung ke Pulau Sumba?',
      en: 'When is the best time to visit Sumba Island?',
    },
    answer: {
      id: 'Sumba indah sepanjang tahun! Bulan Januari–April menawarkan perbukitan savana hijau zamrud yang subur dan air terjun berdebit deras. Bulan Mei–Oktober menghadirkan langit cerah, sunset dramatis, dan savana keemasan.',
      en: 'Sumba shines year-round! January–April brings lush emerald-green hills and roaring waterfalls, while May–October offers clear blue skies, dramatic sunsets, and golden savanna landscapes.',
    },
  },
  {
    id: 'faq-2',
    question: {
      id: 'Bandara mana yang harus saya pilih untuk rute overland Sumba?',
      en: 'Which airports should I fly into for an overland Sumba tour?',
    },
    answer: {
      id: 'Untuk paket lintas pulau (4H3M / 5H4M), kami menyarankan mendarat di Bandara Tambolaka (TMC) di Sumba Barat Daya dan pulang dari Bandara Waingapu (WGP) di Sumba Timur, atau sebaliknya, agar perjalanan lebih efisien.',
      en: 'For cross-island tours (4D3N / 5D4N), we recommend flying into Tambolaka Airport (TMC) in Southwest Sumba and departing from Waingapu Airport (WGP) in East Sumba (or vice versa) to avoid backtracking.',
    },
  },
  {
    id: 'faq-3',
    question: {
      id: 'Bagaimana cara booking paket atau sewa guide/fotografer di Zona Sumba?',
      en: 'How do I book a tour, local guide, or photographer on Zona Sumba?',
    },
    answer: {
      id: 'Cukup gunakan Kalkulator Estimasi Biaya & Pilih Tanggal, lalu klik tombol "Book / Konsultasi via WhatsApp" atau ikon Live Chat. Anda akan langsung terhubung ke WhatsApp tim kami dengan pesan terisi otomatis—tanpa perlu login.',
      en: 'Simply use our Trip Cost Estimator & Date Picker, then tap "Book / Inquire via WhatsApp" or the floating Live Chat widget. It pre-fills your details into WhatsApp with zero account signup.',
    },
  },
  {
    id: 'faq-4',
    question: {
      id: 'Apakah saya bisa memesan untuk 1 orang (solo traveler) atau custom rombongan?',
      en: 'Can I book as a solo traveler or customize a private group trip?',
    },
    answer: {
      id: 'Tentu bisa! Solo traveler bisa bergabung ke Open Trip rutin kami atau memilih paket harian per orang, sementara keluarga/kantor dapat memesan Private Tour dengan rute dan durasi sesuai permintaan.',
      en: 'Absolutely! Solo travelers can join our scheduled Open Trips or book per-person day tours, while couples, families, and groups can customize a 100% Private Tour.',
    },
  },
  {
    id: 'faq-5',
    question: {
      id: 'Apakah harga di website sudah sesuai untuk wisatawan domestik & mancanegara?',
      en: 'Are the IDR and USD prices transparent for both domestic and international guests?',
    },
    answer: {
      id: 'Ya! Anda dapat mengganti bahasa ID (IDR) atau EN (USD) di pojok kanan atas untuk melihat estimasi harga secara transparan. Penawaran akhir akan dikonfirmasi kembali via WhatsApp sesuai jumlah peserta dan tanggal pilihan.',
      en: 'Yes! Switch between ID (IDR) and EN (USD) in the top bar anytime for transparent estimates. Final confirmation based on group size and dates is handled directly on WhatsApp.',
    },
  },
];

export const socialLinks = [
  {
    name: 'Instagram',
    handle: '@zonasumba.id',
    href: 'https://instagram.com/zonasumba.id',
  },
  {
    name: 'Facebook',
    handle: 'Zona Sumba Travel',
    href: 'https://facebook.com/zonasumba.travel',
  },
  {
    name: 'YouTube',
    handle: 'Zona Sumba Official',
    href: 'https://youtube.com/@zonasumba',
  },
];
