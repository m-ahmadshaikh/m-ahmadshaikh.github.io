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
    'Shopify developer at Studio Almond since 2023 — complete storefront deliveries (Abel, Flooring Xtra, Acorn), custom theme surfaces including a flooring calculator and bespoke PDPs, plus scoped B2B commerce engineering. Liquid, JavaScript, and theme settings for merchandising teams.',
  experience: [
    {
      role: 'Shopify Developer',
      company: 'Studio Almond',
      period: '2023 – Present',
      bullets: [
        {
          text: 'Abel Fragrance (Shopify Plus): complete Shopify storefront development with Studio Almond — international browse, product templates, collections, and theme settings on the live Plus storefront.',
          href: '/work/abel-fragrance/',
        },
        {
          text: 'Flooring Xtra: complete storefront development including a custom flooring calculator, collection/PDP architecture, and multi-location store-directory templates.',
          href: '/work/flooring-xtra/',
        },
        {
          text: 'Acorn Furniture: complete Shopify storefront development — catalog templates and merchandising settings on a furniture catalog.',
          href: '/work/acorn-furniture/',
        },
        {
          text: 'BLUNT Umbrellas: Neo PDP and other bespoke product-page templates, plus regional theme updates and follow-on Shopify work.',
          href: '/work/blunt-umbrellas/',
        },
        {
          text: 'Baya & Furtex: complex ad hoc commerce — trade/B2B pricing and native search migration support, not full storefront builds.',
          href: '/work/baya-furtex-b2b/',
        },
      ],
    },
    {
      role: 'Frontend Developer',
      company: 'Authornate',
      period: 'August 2022 – January 2023',
      bullets: [
        { text: 'Built and maintained web applications with React and CSS modules.' },
        { text: 'Implemented responsive UI layouts for production releases.' },
      ],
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
      items: 'Liquid, theme architecture, Shopify Plus templates, international markets, bespoke PDPs, admin extensions',
    },
    {
      label: 'Frontend',
      items: 'JavaScript, HTML/CSS, responsive layouts, accessibility-minded markup',
    },
    {
      label: 'Engineering',
      items: 'Custom calculators in theme, B2B pricing surfaces, catalog QA, native search migrations',
    },
  ] satisfies ResumeSkillGroup[],
};