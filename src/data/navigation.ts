// Navigation tree for sidebar and breadcrumbs
export const navigationTree = {
  home: { label: 'Home', href: '/' },
  sections: [
    {
      label: 'Cosmology',
      href: '/cosmology',
      children: [
        { label: 'Gaia — The Planetary Snowman', href: '/cosmology/gaia' },
        { label: 'Aether & Azoth', href: '/cosmology/aether-azoth' },
        { label: 'The Wastes', href: '/cosmology/the-wastes' },
        { label: 'Realms Beyond', href: '/cosmology/realms-beyond' },
      ],
    },
    {
      label: 'Earth',
      href: '/earth',
      children: [
        { label: 'The Ice Wall', href: '/earth/ice-wall' },
        { label: "Sentinel's Gate", href: '/earth/sentinels-gate' },
        { label: "Tiger's Gate", href: '/earth/tigers-gate' },
        { label: "Serpent's Gate", href: '/earth/serpents-gate' },
        { label: "Leviathan's Gate", href: '/earth/leviathans-gate' },
      ],
    },
    {
      label: 'Atlas',
      href: '/atlas',
      children: [
        { label: 'Overview', href: '/atlas' },
        { label: 'Thoth', href: '/atlas/thoth' },
        { label: 'Men & Nevice', href: '/atlas/men-nevice' },
        { label: 'The Avalons', href: '/atlas/avalons' },
        { label: 'Arthornia', href: '/atlas/arthornia' },
        { label: 'Dazbogga', href: '/atlas/dazbogga' },
        { label: 'Islands of the Blessed', href: '/atlas/islands-of-the-blessed' },
        { label: 'Kerva & Kabola', href: '/atlas/kerva-kabola' },
        { label: 'Patacia', href: '/atlas/patacia' },
        { label: 'Zura', href: '/atlas/zura' },
        { label: 'Germania', href: '/atlas/germania' },
        { label: 'Dishipasu', href: '/atlas/dishipasu' },
        { label: 'Xenonia', href: '/atlas/xenonia' },
        { label: 'Aten', href: '/atlas/aten' },
      ],
    },
    {
      label: 'Akupara',
      href: '/akupara',
      children: [
        { label: 'Overview', href: '/akupara' },
        { label: 'Abrais', href: '/akupara/abrais' },
        { label: 'Ü', href: '/akupara/u' },
        { label: 'Xia', href: '/akupara/xia' },
        { label: 'Visania', href: '/akupara/visania' },
        { label: 'New Cahokia', href: '/akupara/new-cahokia' },
        { label: 'Nut', href: '/akupara/nut' },
        { label: 'Iwas', href: '/akupara/iwas' },
        { label: 'Manurva', href: '/akupara/manurva' },
        { label: 'Macro Micronesia', href: '/akupara/macro-micronesia' },
        { label: 'Weldrum', href: '/akupara/weldrum' },
        { label: 'Palibius', href: '/akupara/palibius' },
        { label: 'Sila & Caribdis', href: '/akupara/sila-caribdis' },
        { label: 'Draconic Isles', href: '/akupara/draconic-isles' },
        { label: 'Garnia', href: '/akupara/garnia' },
        { label: 'Terra Nova', href: '/akupara/terra-nova' },
        { label: 'Eden', href: '/akupara/eden' },
        { label: 'Oosa', href: '/akupara/oosa' },
        { label: 'Formosa Ultima', href: '/akupara/formosa-ultima' },
        { label: 'Greater Lamuria', href: '/akupara/greater-lamuria' },
        { label: 'Patmos', href: '/akupara/patmos' },
        { label: 'Alipia', href: '/akupara/alipia' },
        { label: 'Doveland', href: '/akupara/doveland' },
        { label: 'New Caribbean', href: '/akupara/new-caribbean' },
        { label: 'Yakaruna Sea Forest', href: '/akupara/yakaruna-sea-forest' },
        { label: 'Oracula', href: '/akupara/oracula' },
        { label: 'Sequoia', href: '/akupara/sequoia' },
        { label: 'Sky Caverns', href: '/akupara/sky-caverns' },
        { label: 'Anubis', href: '/akupara/anubis' },
        { label: 'Rafigia', href: '/akupara/rafigia' },
        { label: 'Robinsonia', href: '/akupara/robinsonia' },
        { label: 'Alakaringa', href: '/akupara/alakaringa' },
        { label: 'Yotenheimar', href: '/akupara/yotenheimar' },
        { label: 'Päidwal', href: '/akupara/paidwal' },
        { label: 'Amazonia', href: '/akupara/amazonia' },
        { label: 'Horus', href: '/akupara/horus' },
        { label: 'Amanra', href: '/akupara/amanra' },
      ],
    },
    {
      label: 'Montaigne Ring',
      href: '/akupara/montaigne-ring',
      children: [
        { label: 'Niflheim', href: '/akupara/montaigne-ring/niflheim' },
        { label: 'Alfus', href: '/akupara/montaigne-ring/alfus' },
        { label: 'Shangri-La', href: '/akupara/montaigne-ring/shangri-la' },
        { label: 'Chinovation Isles', href: '/akupara/montaigne-ring/chinovation-isles' },
        { label: 'Canals of Aken', href: '/akupara/montaigne-ring/canals-of-aken' },
        { label: 'Shambala', href: '/akupara/montaigne-ring/shambala' },
      ],
    },
    {
      label: 'The Outer Wastes',
      href: '/outer-wastes',
      children: [
        { label: 'Frozen Wastes', href: '/outer-wastes/frozen-wastes' },
        { label: 'Volcanic Wastes', href: '/outer-wastes/volcanic-wastes' },
        { label: 'Sunken Wastes', href: '/outer-wastes/sunken-wastes' },
        { label: 'Scorched Wastes', href: '/outer-wastes/scorched-wastes' },
        { label: 'Irradiated Wastes', href: '/outer-wastes/irradiated-wastes' },
        { label: 'Titanic Forest', href: '/outer-wastes/titanic-forest' },
        { label: 'Asgard', href: '/outer-wastes/asgard' },
        { label: 'Hyperborea', href: '/outer-wastes/hyperborea' },
        { label: 'Valhalla', href: '/outer-wastes/valhalla' },
      ],
    },
    {
      label: 'Bestiary',
      href: '/bestiary',
    },
    {
      label: 'Peoples',
      href: '/peoples',
    },
    {
      label: 'Mythology',
      href: '/mythology',
    },
    {
      label: 'Maps',
      href: '/maps',
    },
    {
      label: 'Timeline',
      href: '/timeline',
    },
    {
      label: 'About',
      href: '/about',
    },
  ],
};

// Helper to find breadcrumbs for a given path
export function getBreadcrumbs(path: string): Array<{ label: string; href?: string }> {
  const breadcrumbs: Array<{ label: string; href?: string }> = [];
  
  for (const section of navigationTree.sections) {
    if (path === section.href) {
      breadcrumbs.push({ label: section.label, href: section.href });
      return breadcrumbs;
    }
    
    if (section.children && path.startsWith(section.href + '/')) {
      breadcrumbs.push({ label: section.label, href: section.href });
      
      for (const child of section.children) {
        if (path === child.href) {
          breadcrumbs.push({ label: child.label });
          return breadcrumbs;
        }
      }
      
      // Check for deeper nesting (e.g., montaigne-ring)
      for (const child of section.children) {
        if (child.children && path.startsWith(child.href + '/')) {
          breadcrumbs.push({ label: child.label, href: child.href });
          
          for (const grandchild of child.children) {
            if (path === grandchild.href) {
              breadcrumbs.push({ label: grandchild.label });
              return breadcrumbs;
            }
          }
        }
      }
    }
  }
  
  return breadcrumbs;
}