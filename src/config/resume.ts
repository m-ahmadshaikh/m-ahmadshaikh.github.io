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
    'Shopify developer at Studio Almond since 2023 — complete storefronts (Abel, Flooring Xtra, Acorn), bespoke PDPs and a flooring calculator, scoped B2B commerce, and custom Gadget/admin apps (wishlist, provenance, RRP tooling).',
  experience: [
    {
      role: 'Shopify Developer',
      company: 'Studio Almond',
      period: '2023 – Present',
      bullets: [
        {
          text: 'Complete storefronts: Abel Fragrance (Plus), Flooring Xtra (custom flooring calculator), and Acorn Furniture — templates, collections, and merchandising settings with Studio Almond.',
          href: '/work/abel-fragrance/',
        },
        {
          text: 'BLUNT Umbrellas: Neo PDP and other bespoke product-page templates; regional theme updates on shared branches.',
          href: '/work/blunt-umbrellas/',
        },
        {
          text: 'Woodwrights: bespoke PDPs, Materials page (metaobjects/material picker), and RRP admin app; Baya & Furtex: scoped B2B/trade pricing and search migration — not full storefront builds.',
          href: '/work/woodwrights/',
        },
        {
          text: 'Halcyon: Gadget wishlist app (storefront extensions, membership events) plus finish selection and quotation flows on the storefront theme.',
          href: '/work/halcyon/',
        },
        {
          text: 'HEIREST: Gadget jewellery provenance app — Admin GraphQL, Airtable-backed sync, customer account UI extensions, ownership transfer (staging; some surfaces not production-deployed).',
          href: '/work/heirest/',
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
      items: 'Liquid, Shopify Plus, bespoke PDPs, Gadget apps, admin extensions, customer account UI extensions',
    },
    {
      label: 'Integrations',
      items: 'Admin GraphQL, app proxy / storefront extensions, Airtable sync patterns, metaobjects',
    },
    {
      label: 'Engineering',
      items: 'Theme calculators, B2B pricing surfaces, catalog QA, async commerce workflows',
    },
  ] satisfies ResumeSkillGroup[],
};