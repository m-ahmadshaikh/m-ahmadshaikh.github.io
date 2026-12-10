export type ContributionItem = {
  name: string;
  line: string;
};

export type ContributionGroup = {
  heading: string;
  items: ContributionItem[];
};

export const studioAlmondSection = {
  title: "Shopify stores I've contributed to at Studio Almond",
  intro:
    'Named contributions from agency delivery. Wording reflects scope—research, testing, or implementation—without implying sole ownership or live deployment unless stated in a case study.',
  groups: [
    {
      heading: 'Storefront and merchandising',
      items: [
        {
          name: 'Abel Fragrance',
          line: 'Country-specific shipping information and a country selector on product pages.',
        },
        {
          name: 'BLUNT Umbrellas',
          line: 'Product-card galleries and theme updates across regional storefronts.',
        },
        {
          name: 'Pointer & Hound',
          line: 'Homepage implementation contributions, product breadcrumbs and related products.',
        },
        {
          name: 'Windsor Architectural Hardware',
          line: 'Product grouping, finish matching and product-data validation.',
        },
        {
          name: 'Kōkako',
          line: 'Storefront footer and navigation fixes.',
        },
        {
          name: 'Boh Runga',
          line: 'Product availability and add-to-cart investigation and fixes.',
        },
      ],
    },
    {
      heading: 'B2B, pricing and Shopify apps',
      items: [
        {
          name: 'Baya',
          line: 'Trade and retail pricing across product cards, product pages and the cart.',
        },
        {
          name: 'Furtex',
          line: 'B2B catalog pricing and native Shopify search migration work across AU/NZ.',
        },
        {
          name: 'Bianca Lorenne',
          line: 'Scoped and tested a wholesale order flow for later invoicing.',
        },
        {
          name: 'MUSE Boutique',
          line: 'Automatic discount display in the cart drawer and cart page.',
        },
        {
          name: 'Woodwrights',
          line: 'A Shopify admin tool for managing recommended retail prices.',
        },
        {
          name: 'Team Tees',
          line: 'Product customisation and bulk-discount messaging.',
        },
        {
          name: 'RUBY',
          line: 'Back-in-stock work with STOQ.',
        },
        {
          name: 'Anibou',
          line: 'Tested inventory-driven lead-time messaging.',
        },
      ],
    },
    {
      heading: 'Store operations, account flows and QA',
      items: [
        {
          name: 'Flooring Xtra',
          line: 'Store-page structured data and product-recommendations review.',
        },
        {
          name: 'Halcyon',
          line: 'Product finish selection and Shopify customer-account migration testing.',
        },
        {
          name: 'HEIREST',
          line: 'Vault and Design account flows and customer-account migration testing.',
        },
        {
          name: 'Acorn Furniture',
          line: 'Investigated storefront search relevance and unavailable-product handling.',
        },
        {
          name: 'Four Words',
          line: 'Scoped coloured-gemstone support for the ring configurator.',
        },
      ],
    },
  ] satisfies ContributionGroup[],
};