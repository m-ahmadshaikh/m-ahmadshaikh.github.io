import { siteConfig } from '@/config/site';

export type ResumeBullet = {
  text: string;
  href?: string;
};

export type ResumeJob = {
  role: string;
  company: string;
  period: string;
  bullets: ResumeBullet[];
};

export type ResumeEducation = {
  degree: string;
  school: string;
  period: string;
};

export type ResumeSkillGroup = {
  label: string;
  items: string;
};

export const resume = {
  name: 'Muhammad Ahmad Bilal',
  title: 'Shopify Developer',
  email: siteConfig.author.email,
  linkedIn: 'https://www.linkedin.com/in/ahmadshaikhk',
  portfolio: siteConfig.siteUrl,
  summary:
    'Shopify developer at Studio Almond since 2023 — complete storefronts, bespoke PDPs, linked-product configuration with async section prerendering, scoped B2B commerce, and custom Gadget/admin applications.',
  experience: [
    {
      role: 'Shopify Developer',
      company: 'Studio Almond',
      period: '2023 – Present',
      bullets: [
        {
          text: 'Complete storefronts: Abel (Plus), Flooring Xtra (flooring calculator), Acorn — collections, templates, and merchandising settings with Studio Almond.',
          href: '/work/abel-fragrance/',
        },
        {
          text: 'BLUNT Neo/bespoke PDPs; Woodwrights bespoke PDPs, Materials library, RRP admin; Baya & Furtex scoped B2B pricing — not full storefront builds.',
          href: '/work/blunt-umbrellas/',
        },
        {
          text: 'Halcyon & HEIREST: configuration beyond three native Shopify options — linked products, async PDP section prerendering, and browser-backed selection state.',
          href: '/work/halcyon/',
        },
        {
          text: 'HEIREST Toi et Moi gemstone pairing, grouped catalogue merchandising, and Gadget provenance app with customer account extensions (partial staging).',
          href: '/work/heirest/',
        },
        {
          text: 'Halcyon Gadget wishlist with storefront extensions, membership hooks, and quotation-oriented theme integration.',
          href: '/work/halcyon/',
        },
      ],
    },
    {
      role: 'Frontend Developer',
      company: 'Authornate',
      period: 'August 2022 – January 2023',
      bullets: [{ text: 'Built and maintained React web applications and responsive CSS-module layouts for production releases.' }],
    },
  ] satisfies ResumeJob[],
  education: [
    {
      degree: 'BS Software Engineering',
      school: 'National University of Sciences and Technology (NUST)',
      period: '2018 – 2022',
    },
  ] satisfies ResumeEducation[],
  skills: [
    {
      label: 'Shopify',
      items: 'Liquid, Shopify Plus, section rendering, linked-product PDPs, Gadget apps, customer account extensions',
    },
    {
      label: 'Integrations',
      items: 'Shopify admin APIs, structured catalogue data, async storefront sections, session-backed selection state, Airtable sync',
    },
    {
      label: 'Engineering',
      items: 'PDP prerendering, theme calculators, B2B pricing surfaces, custom applications',
    },
  ] satisfies ResumeSkillGroup[],
};