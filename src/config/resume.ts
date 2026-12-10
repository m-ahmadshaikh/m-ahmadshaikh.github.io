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
    'Shopify developer at Studio Almond since 2023, building custom Plus storefronts, B2B pricing surfaces, and international theme architecture. Liquid, JavaScript, and theme settings for merchandising teams. Developed in collaboration with Studio Almond on client deliveries below.',
  experience: [
    {
      role: 'Shopify Developer',
      company: 'Studio Almond',
      period: '2023 – Present',
      bullets: [
        {
          text: 'Abel Fragrance (Shopify Plus): product templates, country/region switching, and market-specific shipping modules on the storefront theme.',
          href: '/work/abel-fragrance/',
        },
        {
          text: 'Flooring Xtra: collection architecture, store-directory templates, structured-data review, and catalogue QA on a multi-location catalog.',
          href: '/work/flooring-xtra/',
        },
        {
          text: 'Baya & Furtex: scoped B2B/trade pricing support on product cards, PDPs, and cart lines — support work, not full storefront builds.',
          href: '/work/baya-furtex-b2b/',
        },
        {
          text: 'Woodwrights: Shopify admin extension for recommended retail pricing entry — developed with Studio Almond.',
          href: '/work/woodwrights/',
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
      items: 'Liquid, theme architecture, Shopify Plus templates, international markets, app theming, admin extensions',
    },
    {
      label: 'Frontend',
      items: 'JavaScript, HTML/CSS, responsive layouts, accessibility-minded markup',
    },
    {
      label: 'Engineering',
      items: 'Structured data review, catalog QA, B2B pricing surfaces, native search migrations',
    },
  ] satisfies ResumeSkillGroup[],
};