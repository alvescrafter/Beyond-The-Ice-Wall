// Timeline events for the interactive timeline
export interface TimelineEvent {
  date: string;
  dateSort: number;
  title: string;
  description: string;
  globe: 'earth' | 'atlas' | 'akupara' | 'wastes' | 'cosmology';
  relatedPages?: string[];
  era: string;
}

export const timelineEvents: TimelineEvent[] = [
  {
    date: '~4 Billion Years Ago',
    dateSort: -4000000000,
    title: 'Akupara Forms',
    description: 'The bottom and largest globe of Gaia forms — the most ancient landmass in the planetary snowman. Primordial and raw, with no Aether to constrain reality.',
    globe: 'akupara',
    era: 'Pre-History',
  },
  {
    date: '~3 Billion Years Ago',
    dateSort: -3000000000,
    title: 'Atlas Forms',
    description: 'The middle globe of Gaia forms, roughly twice the size of Earth. Aether is moderate here — enough for strange creatures but not the full esoteric madness of Akupara.',
    globe: 'atlas',
    era: 'Pre-History',
  },
  {
    date: 'Millions of Years Ago',
    dateSort: -100000000,
    title: 'The Great Dying',
    description: 'The cataclysmic event that destroyed the Suminite civilization — the most advanced sentient race to ever exist. Survivors scatter across Earth, Atlas, and Akupara.',
    globe: 'cosmology',
    era: 'Pre-History',
  },
  {
    date: 'Miocene Era',
    dateSort: -23000000,
    title: 'Chinovation Isles Rise',
    description: 'Lands are magnetically ripped from the ground and hurled into the sky, forming the floating archipelago above the Montaigne Ring. Miocene-era megafauna trapped on the islands.',
    globe: 'akupara',
    era: 'Pre-History',
  },
  {
    date: '~6 Million Years Ago',
    dateSort: -6000000,
    title: 'Vogelvolk Attain Sapiens',
    description: 'A lineage of Pachycephalosaurus first attains the spark of sapiens in Shangri-La. Over millions of years, they diverge into five distinct species with a trade-based civilization.',
    globe: 'akupara',
    era: 'Pre-History',
  },
  {
    date: '~8000 Years Ago',
    dateSort: -8000,
    title: 'Proto-Yagans Cross Sentinel\'s Gate',
    description: 'The first known humans cross through the Ice Wall via Sentinel\'s Gate, becoming the Bay Noongeor people of Thoth.',
    globe: 'earth',
    era: 'Early Exploration',
  },
  {
    date: '~150 BCE',
    dateSort: -150,
    title: 'Foshayti Arrive in Thoth',
    description: 'Norse-descended Foshayti people arrive and settle in the Nomad Continent of Thoth.',
    globe: 'atlas',
    era: 'Early Exploration',
  },
  {
    date: '~1100 CE',
    dateSort: 1100,
    title: 'Norgri Arrive in Thoth',
    description: 'The Norgri people, also of Norse descent, arrive and settle alongside the Bay Noongeor and Foshayti in Thoth.',
    globe: 'atlas',
    era: 'Early Exploration',
  },
  {
    date: '~1200 BCE',
    dateSort: -1200,
    title: 'Spath Arrives in Xenonia',
    description: 'The enigmatic entity Spath arrives in Xenonia and begins a reign of terror. Centuries of decapitation lead to the evolution of the Blemier — headless sapient beings.',
    globe: 'atlas',
    era: 'The Blemier War',
  },
  {
    date: 'Post-Spath Era',
    dateSort: -500,
    title: 'The Blemier War',
    description: 'After Spath flees, the Blemier fight the remaining "head people" in a bloody rivalry. The physically superior Blemier win, forcing humans to flee to Dishipasu and other islands.',
    globe: 'atlas',
    era: 'The Blemier War',
  },
  {
    date: '1522 CE',
    dateSort: 1522,
    title: 'Magellan Expedition Discovers Thoth',
    description: 'European explorers from the Magellan expedition discover the continent of Thoth, beginning the era of Earth-Atlas contact.',
    globe: 'atlas',
    era: 'Colonial Era',
  },
  {
    date: 'Colonial Era',
    dateSort: 1550,
    title: 'Spanish Colonize Germania',
    description: 'Spanish colonists arrive in Germania and nearly wipe out the peaceful Zoad beings through hunting. The continent\'s "everything comes in pairs" nature is documented.',
    globe: 'atlas',
    era: 'Colonial Era',
  },
  {
    date: 'Colonial Era',
    dateSort: 1600,
    title: 'Ottoman Explorers Find Patacia',
    description: 'Ottoman explorers discover Patacia beyond Leviathan\'s Gate — a prehistoric land of dinosaurs, armored sauropods, and giant crocodiles.',
    globe: 'atlas',
    era: 'Colonial Era',
  },
  {
    date: '~1585-1590 CE',
    dateSort: 1587,
    title: 'Lost Colony of Roanoke Vanishes',
    description: 'The Croatan people of Roanoke somehow make their way through the Ice Wall and Montaigne Ring to Manurva in Akupara.',
    globe: 'akupara',
    era: 'Colonial Era',
  },
  {
    date: '1830 AD',
    dateSort: 1830,
    title: 'Current Setting',
    description: 'The year of the map. Earth, Atlas, and Akupara are partially explored. The Montaigne Ring and Outer Wastes remain largely uncharted. ~6 billion people estimated on Akupara.',
    globe: 'cosmology',
    era: 'Present Day',
  },
];