export interface NavLink {
  label: string;
  href: string;
}

export const siteConfig = {
  name: 'Muhammad Ahmad Bilal',
  title: 'Muhammad Ahmad Bilal — Shopify development for agencies',
  description:
    'Muhammad Ahmad Bilal builds custom Liquid storefront features for agency teams — B2B pricing, product pages, and cart flows.',
  siteUrl: 'https://m-ahmadshaikh.github.io',
  language: 'en',
  locale: 'en_US',
  dateLocale: 'en-US',
  socialImage: '/og-image.png',

  author: {
    name: 'Muhammad Ahmad Bilal',
    role: 'Shopify developer',
    location: 'Islamabad, Pakistan',
    email: 'ahmedbilal575@gmail.com',
  },

  availability: {
    enabled: false,
    label: '',
  },

  action: { label: 'Email me', href: 'mailto:ahmedbilal575@gmail.com' },

  resumePdf: '/resume.pdf',

  cookieConsent: {
    enabled: false,
  },

  socials: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/ahmadshaikhk' }] satisfies NavLink[],
};

export const navigation: NavLink[] = [
  { label: 'Work', href: '/work/' },
  { label: 'Contact', href: '/#contact' },
];

export const legalLinks: NavLink[] = [];