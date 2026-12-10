export type ContributionStatus = 'deployed' | 'staging' | 'investigation';

export type ContributionItem = {
  name: string;
  line: string;
  status: ContributionStatus;
};

export type ContributionGroup = {
  heading: string;
  items: ContributionItem[];
};

export const studioAlmondSection = {
  title: "Shopify stores I've contributed to at Studio Almond",
  intro:
    'Named contributions from agency delivery. Status reflects verification level — not sole ownership of the storefront.',
  groups: [
    {
      heading: 'Storefront and merchandising',
      items: [
        {
          name: 'Abel Fragrance',
          line: 'Country-specific shipping information and a country selector on product pages.',
          status: 'staging',
        },
        {
          name: 'BLUNT Umbrellas',
          line: 'Product-card galleries and theme updates across regional storefronts.',
          status: 'deployed',
        },
        {
          name: 'Pointer & Hound',
          line: 'Homepage implementation contributions, product breadcrumbs and related products.',
          status: 'staging',
        },
        {
          name: 'Windsor Architectural Hardware',
          line: 'Product grouping, finish matching and product-data validation.',
          status: 'investigation',
        },
        {
          name: 'Kōkako',
          line: 'Storefront footer and navigation fixes.',
          status: 'investigation',
        },
        {
          name: 'Boh Runga',
          line: 'Product availability and add-to-cart investigation and fixes.',
          status: 'investigation',
        },
      ],
    },
    {
      heading: 'B2B, pricing and Shopify apps',
      items: [
        {
          name: 'Baya',
          line: 'Trade and retail pricing across product cards, product pages and the cart.',
          status: 'staging',
        },
        {
          name: 'Furtex',
          line: 'B2B catalog pricing and native Shopify search migration work across AU/NZ.',
          status: 'staging',
        },
        {
          name: 'Bianca Lorenne',
          line: 'Scoped and tested a wholesale order flow for later invoicing.',
          status: 'investigation',
        },
        {
          name: 'MUSE Boutique',
          line: 'Automatic discount display in the cart drawer and cart page.',
          status: 'staging',
        },
        {
          name: 'Woodwrights',
          line: 'A Shopify admin tool for managing recommended retail prices.',
          status: 'staging',
        },
        {
          name: 'Team Tees',
          line: 'Product customisation and bulk-discount messaging.',
          status: 'investigation',
        },
        {
          name: 'RUBY',
          line: 'Back-in-stock work with STOQ.',
          status: 'staging',
        },
        {
          name: 'Anibou',
          line: 'Tested inventory-driven lead-time messaging.',
          status: 'investigation',
        },
      ],
    },
    {
      heading: 'Store operations, account flows and QA',
      items: [
        {
          name: 'Flooring Xtra',
          line: 'Store-page structured data and product-recommendations review.',
          status: 'investigation',
        },
        {
          name: 'Halcyon',
          line: 'Product finish selection and Shopify customer-account migration testing.',
          status: 'staging',
        },
        {
          name: 'HEIREST',
          line: 'Vault and Design account flows and customer-account migration testing.',
          status: 'staging',
        },
        {
          name: 'Acorn Furniture',
          line: 'Investigated storefront search relevance and unavailable-product handling.',
          status: 'investigation',
        },
        {
          name: 'Four Words',
          line: 'Scoped coloured-gemstone support for the ring configurator.',
          status: 'investigation',
        },
      ],
    },
  ] satisfies ContributionGroup[],
};