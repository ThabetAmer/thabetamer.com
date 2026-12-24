export interface Brand {
  id: string;
  name: string;
  url: string;
  // One-colour (near-black) logo, inverted in dark mode. Without one, the name is shown as text.
  // width/height are display sizes, balanced so every logo carries similar visual weight.
  logo?: { src: string; width: number; height: number };
}

export const brands: Brand[] = [
  {
    id: 'apricot',
    name: 'Apricot International',
    url: 'https://apricotinternational.org',
    logo: { src: '/images/brands/apricot.webp', width: 142, height: 40 }
  },
  {
    id: 'unblocked',
    name: 'Unblocked Brands',
    url: 'https://www.nftco.com',
    logo: { src: '/images/brands/unblocked.webp', width: 139, height: 34 }
  },
  {
    id: 'obi',
    name: 'OBI Digital',
    url: 'https://www.obidigital.org',
    logo: { src: '/images/brands/obi.webp', width: 87, height: 67 }
  },
  {
    id: 'mercycorps',
    name: 'Prosper Global (formerly Mercy Corps)',
    url: 'https://www.prosperglobal.org',
    logo: { src: '/images/brands/mercy-corps.webp', width: 167, height: 35 }
  },
  {
    id: 'dtglobal',
    name: 'DT Global',
    url: 'https://dt-global.com',
    logo: { src: '/images/brands/dt-global.webp', width: 168, height: 38 }
  },
  {
    id: 'care',
    name: 'CARE International',
    url: 'https://www.care.org',
    logo: { src: '/images/brands/care.webp', width: 125, height: 41 }
  },
  {
    id: 'irc',
    name: 'IRC',
    url: 'https://www.rescue.org',
    logo: { src: '/images/brands/irc.webp', width: 51, height: 74 }
  },
  {
    id: 'hunter-douglas',
    name: 'Hunter Douglas North America',
    url: 'https://www.hunterdouglas.com',
    logo: { src: '/images/brands/hunter-douglas.webp', width: 168, height: 24 }
  },
  {
    id: 'cambridge',
    name: 'Cambridge Education',
    url: 'https://www.camb-ed.com'
  },
  {
    id: 'abt',
    name: 'Abt Global',
    url: 'https://www.abtglobal.com',
    logo: { src: '/images/brands/abt.webp', width: 68, height: 68 }
  },
  {
    id: 'dai',
    name: 'DAI',
    url: 'https://www.dai.com',
    logo: { src: '/images/brands/dai.webp', width: 128, height: 32 }
  },
  {
    id: 'souktel',
    name: 'Souktel',
    url: 'https://www.souktel.org',
    logo: { src: '/images/brands/souktel.webp', width: 155, height: 38 }
  },
  {
    id: 'konektid',
    name: 'Konektid',
    url: 'https://www.konektid.com',
    logo: { src: '/images/brands/konektid.webp', width: 125, height: 25 }
  },
  {
    id: 'cnfa',
    name: 'CNFA',
    url: 'https://www.cnfa.org',
    logo: { src: '/images/brands/cnfa.webp', width: 117, height: 56 }
  },
  {
    id: 'unodc',
    name: 'UNODC',
    url: 'https://www.unodc.org'
  },
  {
    id: 'ibtci',
    name: 'IBTCI',
    url: 'https://www.ibtci.com',
    logo: { src: '/images/brands/ibtci.webp', width: 64, height: 64 }
  },
  {
    id: 'iqvia',
    name: 'IQVIA',
    url: 'https://www.iqvia.com',
    logo: { src: '/images/brands/iqvia.webp', width: 168, height: 30 }
  }
];
