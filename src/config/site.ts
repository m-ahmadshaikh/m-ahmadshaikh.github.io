export interface NavLink {
  label: string;
  href: string;
}

export const siteConfig = {
  name: 'Muhammad Ahmad Bilal',
  title: 'Muhammad Ahmad Bilal — Shopify development for ambitious ecommerce brands',
  description:
    "I'm Muhammad Ahmad Bilal, a Shopify developer at Studio Almond. Since 2023, I've been building premium storefronts, custom ecommerce functionality and maintainable frontend solutions.",
  siteUrl: 'https://m-ahmadshaikh.github.io',
  language: 'en',
  locale: 'en_US',
  dateLocale: 'en-US',
  socialImage: '/og-share.png',

  author: {
    name: 'Muhammad Ahmad Bilal',
    role: 'Shopify theme developer',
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
  { label: 'Résumé', href: '/resume/' },
  { label: 'Contact', href: '/#contact' },
];

export const legalLinks: NavLink[] = [];