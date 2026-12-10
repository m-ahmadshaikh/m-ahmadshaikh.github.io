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
    'Shopify developer at Studio Almond since 2023 — complete storefronts, bespoke PDPs, linked-product configuration with PDP section prerendering, scoped B2B commerce, and Gadget/admin apps.',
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
          text: 'BLUNT Neo/bespoke PDPs; Woodwrights bespoke PDPs, Materials metaobjects, RRP admin; Baya & Furtex scoped B2B pricing — not full storefront builds.',
          href: '/work/blunt-umbrellas/',
        },
        {
          text: 'Halcyon & HEIREST: custom configuration past Shopify’s three native options — linked products, async PDP section prerendering (alternate component views, section replacement, session state).',
          href: '/work/halcyon/',
        },
        {
          text: 'HEIREST Toi et Moi: gemstone line-item properties, Product Group metaobjects, iJewel; Gadget provenance app (Admin GraphQL, Airtable, customer account extensions, staging).',
          href: '/work/heirest/',
        },
        {
          text: 'Halcyon Gadget wishlist — storefront extensions, membership events, and quotation flows on the live theme.',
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
      items: 'Liquid, Shopify Plus, Section Rendering API, linked-product PDPs, Gadget apps, customer account extensions',
    },
    {
      label: 'Integrations',
      items: 'Admin GraphQL, metaobjects/metafields, async storefront sections, session-backed selection state, Airtable sync',
    },
    {
      label: 'Engineering',
      items: 'PDP prerendering, theme calculators, B2B pricing surfaces, custom apps',
    },
  ] satisfies ResumeSkillGroup[],
};