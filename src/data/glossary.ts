// Glossary terms for the sidebar widget
export const glossaryTerms = [
  {
    term: 'Aether',
    definition: 'The invisible substance that stabilizes reality. Dense at high elevation (Earth), thinning as you descend through Atlas and Akupara. Affects gravity, light, and reality stabilization.',
  },
  {
    term: 'Azoth',
    definition: 'The anti-aether. Flows through all matter as a power source. Highly concentrated at Earth\'s core in Agartha. In cosmic battle with Aether — think matter and antimatter.',
  },
  {
    term: 'Gaia',
    definition: 'The planetary snowman — the entire structure of Earth, Atlas, and Akupara stacked vertically. Surrounded by the Wastes which form an eggshell around the globes.',
  },
  {
    term: 'Suminite',
    definition: 'An ancient race of sentient mammal-lizard creatures. The most advanced civilization before the Great Dying. Only six surviving members remain, including the Jade Emperor.',
  },
  {
    term: 'Blemier',
    definition: 'Sapient headless beings with facial features on their torso. Created by Spath through centuries of decapitation in Xenonia. Now peaceful coexist with "head people."',
  },
  {
    term: 'Montaigne Ring',
    definition: 'The treacherous ring of mountains and canyons that separates Atlas from Akupara. Like the Ice Wall of Earth, but for the second globe.',
  },
  {
    term: 'Vogelvolk',
    definition: 'Sapient dinosaurs descended from Pachycephalosaurus. Five distinct species that rely on each other in a trade-based civilization in Shangri-La.',
  },
  {
    term: 'Zoad',
    definition: 'Peaceful sentient hippo-elephant creatures from Germania. Known for their kindness and social nature. Nearly wiped out by Spanish colonization.',
  },
  {
    term: 'Nephilim',
    definition: 'Biblical children of angels and earthly women. Large giant creatures with ethereal power. Colonies exist in Amanra on Akupara.',
  },
  {
    term: 'Shamir',
    definition: 'A precious material that can cut through almost anything. Glowing red substance monopolized by the Red Israelites of Abrais. Similar to Valyrian steel.',
  },
  {
    term: 'The Great Dying',
    definition: 'The cataclysmic event that destroyed the Suminite civilization millions of years ago, scattering survivors across Earth, Atlas, and Akupara.',
  },
  {
    term: 'Spath',
    definition: 'An enigmatic and powerful entity that arrived in Xenonia around 1200 BCE. Created the Blemier through centuries of decapitation. Fled after realizing he created something uncontrollable.',
  },
];

export function getGlossaryTerm(term: string): string | undefined {
  return glossaryTerms.find(t => t.term.toLowerCase() === term.toLowerCase())?.definition;
}