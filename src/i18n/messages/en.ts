/** English UI strings — default catalog; mirror structure in hi.ts */
export type MessageTree = {
  [key: string]: string | MessageTree;
};

export const messagesEn = {
  nav: {
    home: 'Home',
    products: 'Our Products',
    story: 'Our Story',
    sourcing: 'Sourcing & Quality',
    journal: 'Journal',
    contact: 'Contact',
    tagline: 'Archival Terroir',
    businessEnquiries: 'Business Enquiries',
    partnerships: 'Business Enquiries',
    folioNavigation: 'Folio Navigation',
    curatorialEdition: 'Curatorial Edition',
    requestDossier: 'Business Enquiries',
    languageLabel: 'Site language',
    selectLanguage: 'Select language',
  },
  common: {
    home: 'Home',
    ourProducts: 'Our Products',
    discoverProduct: 'Discover Product',
    businessEnquiries: 'Business Enquiries',
    contactUs: 'Contact Us',
    brandMotto: 'Good Food • Brighter Days',
    presence: 'Presence:',
    cities: 'New Delhi • London • Paris',
    chhotiTokri: 'Chhoti Tokri',
    close: 'Close',
    openMenu: 'Open Navigation Menu',
  },
  hero: {
    pill: 'Heritage Harvest • Est. India',
    titleLine1: 'Good Food.',
    titleLine2: 'Brighter Days.',
    body:
      'Discover thoughtfully sourced Indian foods, inspired by our rich culinary heritage and made for everyday goodness. Curated from ancestral terroirs for discerning domestic kitchens and global pantries.',
    exploreProducts: 'Explore Our Products',
    ourStory: 'Our Story',
    footnote: 'Single-Origin Terroirs',
    folioRef: 'FOLIO REF: CT-IND-2025',
    plateCaption: 'Curated Indian provisions in archival still life',
  },
  home: {
    curatedTag: 'Archival Monograph',
    curatedTitle: 'Curated Provisions',
    curatedSubtitle:
      '{{count}} curated staples thoughtfully prepared for authentic home cooking, regional culinary discovery, and domestic wholesale partnerships.',
    pureSingleOrigin: 'Pure Single Origin • Zero Additives',
    terroir: 'Terroir',
    viewAllProducts: 'View Complete Product Collection',
    viewAllSub:
      'Explore the entire directory of heritage varietals, traditional heirloom provisions and direct-terroir harvests curated for export.',
    requestTradeDetails: 'Request Trade Details',
    tradeBanner:
      'Available for customized bespoke packaging, institutional bulk orders, and trade enquiries for retailers and distributors.',
  },
  catalogue: {
    breadcrumbProducts: 'Our Products',
    vol: 'VOL. IV',
    archival: 'ARCHIVAL COLLECTION',
    edition: 'EDITION 2025',
    introTag: 'Curated Provisions for Discerning Kitchens & Purveyors',
    title: 'Our Products',
    introBody:
      'Discover a considered selection of Indian food products, inspired by regional culinary traditions and chosen with care.',
    curatorialScope: 'Curatorial Scope',
    curatorialBlurb:
      'Strictly preserved single-origin cultivars, traditional milling, and sun-concentrated botanical harvests for discerning culinary partners.',
    selectedHarvests: 'Selected Harvests',
    tradeTitle: 'Trade & Bulk Inquiries',
    tradeBody:
      'Evaluations for specialty grocers, culinary directors, and retail partners seeking authentic regional Indian provisions.',
    tradeBullet1: 'Custom retail carton & food service packaging',
    tradeBullet2: 'Traceable harvest certificates & lab analysis',
    tradeBullet3: 'Direct farmgate coordination across {{count}} terroirs',
    requestCatalogue: 'Request Trade Catalogue',
    commercialProtocol: 'Commercial Protocol',
    commercialTitle: 'Bespoke Packaging & Bulk Wholesale Specifications',
    commercialBody:
      'Custom pack sizes, private label dossiers, and scheduled pallet logistics across the EU, UK, and worldwide are supported through our New Delhi and Paris trade desks.',
    allProducts: 'All Products',
  },
  productDetail: {
    exploreStory: 'Explore Its Story',
    heritageMonograph: 'HERITAGE ARCHIVAL MONOGRAPH',
    curatorialOverview: 'Curatorial Overview',
    originHeritage: 'ORIGIN & HERITAGE',
    defaultStoryTitle: 'A Harvest with a Distinctive Heritage',
    defaultStoryP1:
      'Grown in traditional agricultural belts and nurtured through natural weather cycles, {{name}} reflects centuries of indigenous agricultural mastery. Each lot is gathered in close coordination with multigenerational farming families who preserve native seed biodiversity.',
    defaultStoryP2:
      'Unlike mass commodity agriculture, no chemical ripening agents or artificial polishing are employed. The natural textures, volatile essential compounds, and rich aromas are shielded through patient low-temperature handling and careful hermetic packaging.',
    provenanceTitle: 'Regional Provenance Note',
    provenanceNote:
      'Sourced from {{region}}. We coordinate with regional partners to certify genuine origin, purity, and sustainable farmgate practices.',
    productHighlight: 'PRODUCT HIGHLIGHT',
    terroir: 'TERROIR',
    specifications: 'SPECIFICATIONS',
    productInfo: 'Product Information',
    specDossier: 'Dossier specifications for culinary reference',
    productName: 'Product Name',
    originTerroir: 'Origin & Terroir',
    botanicalVariety: 'Botanical Variety',
    millingMethod: 'Milling Method',
    plannedPacks: 'Planned Pack Formats',
    shelfLife: 'Shelf Life',
    storage: 'Storage Instructions',
    ingredients: 'Ingredients & Purity',
    specFooter:
      'Technical specifications provided for culinary evaluation and wholesale dossiers.',
    qualitySourcing: 'QUALITY & SOURCING',
    terroirCultivation: 'TERROIR & CULTIVATION',
    qualityApproach: 'Quality Approach',
    fromFarm: 'From Farm to Table',
    qualityIntro:
      'We document sourcing, milling, and packaging with partners. Only verified information is published in this monograph.',
    farmIntro:
      "Carefully cultivated in northern India's alluvial river plains and sun-drenched hill slopes, our harvests benefit from natural seasonal rains, nutrient-rich soils, and gentle handling.",
    fieldStudy: 'Field Study & Cultivation',
    fieldCaption: 'Sustained by seasonal monsoons and ancient agrarian rhythms',
    culinaryInspiration: 'CULINARY INSPIRATION',
    howToEnjoy: 'How to Enjoy',
    culinaryIntro:
      'Made for quiet daily comfort as well as festive culinary centerpieces, our provisions carry a depth of flavor that speaks directly of their soil origin.',
    culinaryStudy: 'CULINARY STUDY: AUTHENTIC DISH',
    culinaryTableware: 'TRADITIONAL TERRACOTTA & BRASS',
    exploreMore: 'Explore More from Chhoti Tokri',
    botanicalAtelier: 'BOTANICAL ATELIER',
    companion: 'Curated Companion Harvests',
    harvest: 'HARVEST 2025',
    badgeSingleOrigin: 'Single-Origin',
    badgeHeirloom: 'Heirloom Variety',
    badgeZeroAdditives: 'Zero Additives',
    defaultOverview:
      'An authentic heritage provision cherished for its distinctive aroma and uncompromising quality. For retail packs, food service supply, or trade dossiers, connect with our desk below.',
    defaultGalleryNote:
      "All photography depicted represents verified agricultural micro-lot harvests and documentary botanical records from northern India's alluvial terroirs.",
    defaultProductSubtitle: 'Traditional Single-Origin Provision',
    defaultOriginFootnote: 'Harvest lot traceable down to primary cultivator clusters.',
    defaultVarietyFootnote: 'Pure heirloom lineage selections.',
    defaultPackFootnote: 'Retail cartons, chef formats & export bulk sacks.',
    defaultStorageFootnote: 'Maintain in cool, dry conditions away from pests.',
    defaultIngredientsFootnote: '100% pure ingredient with zero synthetic fillers or additives.',
  },
  footer: {
    manifesto:
      'An archival monograph celebrating single-origin terroirs, ancestral provenance, and mindful micro-lot harvests of the Indian subcontinent.',
    provisions: 'Provisions',
    curatorial: 'Curatorial',
    ourStory: 'Our Story',
    provenance: 'Provenance & Terroir',
    quality: 'Quality Protocol',
    theJournal: 'The Tokri Journal',
    tradeDesk: 'Global Trade Desk',
    connect: 'Connect',
    enquire: 'Business Enquiries',
    rights: '© 2025 Chhoti Tokri. All Rights Reserved. Single-Origin Subcontinent Provisions.',
  },
  trade: {
    headlinePartner: 'Looking to Partner',
    headlineWith: 'with Chhoti Tokri?',
    introLong:
      'Connect with us to learn more about our product range and explore potential business opportunities. We welcome partnerships with Indian retailers, distributors, specialty grocers, and international culinary purveyors.',
    desks: 'Dedicated Trade Support Across India, London & Paris',
    responseTime: 'Response turnaround within 24 business hours',
    tag: 'Global Trade & Export Liaison',
    title: 'Global Trade & Export Liaison',
    body:
      'Access trade dossiers, verified supplier specifications, and collaborative export scheduling between our India desk and international trade partners.',
    intro:
      'Whether you are exploring retail cartons, food service quantities, or bespoke private label runs, our team can guide packaging, documentation, and logistics planning.',
    retail: 'Retail & Deli',
    retailBody: 'Refined consumer shelf packaging & authentic culinary storytelling.',
    foodService: 'Food Service',
    foodServiceBody: 'Authentic staples curated for restaurants, boutique hotels & chefs.',
    supply: 'Reliable Supply',
    supplyBody: 'Prompt fulfillment and consistent supply for domestic and export partners.',
    desk: 'Domestic & Global Trade Desk',
    initiate: 'Initiate an Enquiry',
    deskBody:
      'Share your portfolio needs and we will respond with specification sheets, sampling options, and lead-time guidance.',
    partnership: 'Discuss a Partnership',
  },
  contact: {
    title: 'Contact Chhoti Tokri',
    subtitle:
      'For product questions, wholesale dossiers, and partnership conversations, reach our team directly.',
    email: 'Email',
    phone: 'Phone',
  },
  enquiry: {
    desk: 'Global Trade & Distribution Desk',
    title: 'Initiate a Trade Enquiry',
    subtitle:
      'Connect with our trade desk for wholesale dossiers, customized packaging specifications, and physical sample boxes.',
    successTitle: 'Enquiry Received',
    successBody:
      'Thank you. Our trade desk will review your request and respond with next steps, typically within two business days.',
    partnerType: 'Partnership Type',
    wholesale: 'Wholesale / Distribution',
    retail: 'Specialty Retail',
    foodService: 'Food Service / Chef',
    other: 'Other Partnership',
    products: 'Products of Interest',
    yourDetails: 'Your Details',
    name: 'Full Name',
    company: 'Company / Kitchen',
    email: 'Email Address',
    country: 'Country / Region',
    message: 'Message & Volume Requirements',
    submit: 'Submit Trade Enquiry',
    download: 'Download Trade Overview PDF',
    required: 'Please complete required fields before submitting.',
  },
  philosophy: {
    tag: 'Curatorial Philosophy',
    titleRooted: 'Rooted in India.',
    titleCare: 'Chosen with Care.',
    body:
      'Chhoti Tokri stands as the custodian of exceptional ingredients—connecting regional terroirs, timeless culinary customs, and an uncompromising standard of provenance for contemporary tables.',
    lineageTag: 'Lineage',
    lineageTitle: 'Culinary Lineage',
    lineageBody:
      'Preserving centuries of indigenous agro-biodiversity, native seed varieties, and ancient kitchen wisdom passed through generations.',
    lineageFoot: 'Heritage Varieties',
    provenanceTag: 'Provenance',
    provenanceTitle: 'Thoughtful Sourcing',
    provenanceBody:
      'Selective harvesting aligned with monsoons and seasonal cycles, directly partnered with multi-generational cultivators and tribal stewards.',
    provenanceFoot: 'Direct Soil Origin',
    integrityTag: 'Integrity',
    integrityTitle: 'Purity & Respect',
    integrityBody:
      'Gentle processing without synthetic intervention, retaining the unblemished botanical aroma, texture, and restorative vitality of every harvest.',
    integrityFoot: 'Unadulterated Standard',
  },
  story: {
    title: 'Our Story',
    tag: 'Archival Heritage',
    symbolTag: 'The Symbol of Gratitude',
    symbolTitle: 'Handwoven Tokri: Mindful Provisioning',
    monographTag: 'The Monograph',
    titleLine1: 'A Story of Food, Roots',
    titleAccent: 'and Everyday Goodness.',
    p1: 'In traditional Indian households, the Chhoti Tokri—or little basket—was never merely a container. It was a daily ritual of care. Fresh greens, sacred grains, and potent spices were gathered thoughtfully in small proportions, ensuring nothing was wasted and everything was savored at its prime vitality.',
    p2: 'Today, Chhoti Tokri reimagines this sacred rhythm for the modern home and global pantry. We honor the custodians of ancestral seeds, bridging remote farmsteads with refined culinary tables from New Delhi to London and Paris.',
    readMore: 'Continue Reading',
  },
  provenance: {
    tag: 'Provenance Protocol',
    title: 'Thoughtfully Sourced.',
    titleAccent: 'Carefully Selected.',
    body: 'We prioritize transparency through verified geographical origin, direct relationships with multi-generational cultivators, and rigorous physical batch inspection—honoring true agricultural lineage.',
    card1Title: 'Origin Traceability',
    card1Body:
      'Every harvest lot is tagged directly to specific micro-regions, recording indigenous soil characteristics, elevation, and village provenance.',
    card1Foot: 'Verified Micro-Region Batches',
    card2Title: 'Seasonal Harvesting',
    card2Body:
      'Gathered strictly during natural maturity windows, avoiding force-ripening or premature harvesting to ensure authentic flavor density.',
    card2Foot: 'Aligned with Monsoon Cycles',
    card3Title: 'Gentle Preservation',
    card3Body:
      'Preserving natural phytonutrients through low-temperature solar drying, mechanical cold-pressing, and hermetic micro-lot sealing.',
    card3Foot: 'Zero Chemical Intervention',
    exploreMap: 'Explore Terroir Map',
  },
  sourcing: {
    srTitle: 'Our Sourcing & Quality',
  },
  journal: {
    backToJournal: 'Back to Journal',
    srTitle: 'The Tokri Journal',
    sectionTag: 'Editorial Journal',
    sectionTitle: 'The Tokri Journal',
    sectionSubtitle:
      'Field notes on Indian harvests, culinary customs, and the quiet art of mindful provisioning.',
    chroniclesTag: 'Editorial Chronicles',
    issueTag: 'Curatorial Issue IV',
    readStory: 'Read the Story',
    keyInsights: 'Key Insights',
    minRead: 'Min Read',
  },
  legal: {
    todoPending: 'TODO: Legal review pending — business to supply final policy text.',
    privacyTitle: 'Privacy Policy',
    termsTitle: 'Terms and Conditions',
    privacyBody:
      'This page describes how Chhoti Tokri may collect and use information from visitors to chhotitokri.com. Final legal text will be published after business and legal review.',
    termsBody:
      'This page will set out the terms for using chhotitokri.com as a brand information and enquiry site. Final legal text will be published after business and legal review.',
  },
  bottomNav: {
    terroir: 'Terroir',
    catalogue: 'Catalogue',
    provenance: 'Provenance',
    journal: 'Journal',
    enquire: 'Enquire',
  },
  categories: {
    rice: 'Rice',
    oils: 'Oils',
    honey: 'Honey',
    spices: 'Spices',
    fruits: 'Dehydrated Fruits',
    atta: 'Atta & Whole Wheat Flour',
  },
  seo: {
    homeTitle: 'Chhoti Tokri – Discover Quality Indian Foods',
    homeDescription:
      'Discover thoughtfully sourced Indian food products at Chhoti Tokri. Explore traditional grains, honey, spices and more.',
    productsTitle: 'Our Products | Chhoti Tokri',
    productsDescription:
      'Explore Chhoti Tokri’s curated Indian provisions: heirloom rice, mustard oil, forest honey, turmeric, dehydrated fruits, and whole wheat atta.',
    aboutTitle: 'Our Story | Chhoti Tokri',
    aboutDescription:
      'Learn how Chhoti Tokri celebrates Indian culinary heritage, ancestral terroirs, and mindful provisioning.',
    sourcingTitle: 'Our Sourcing & Quality | Chhoti Tokri',
    sourcingDescription:
      'See how Chhoti Tokri approaches origin traceability, seasonal harvesting, and gentle preservation across India.',
    journalTitle: 'The Tokri Journal | Chhoti Tokri',
    journalDescription:
      'Read editorial notes on Indian foodways, rare harvests, and everyday nourishment from Chhoti Tokri.',
    contactTitle: 'Contact & Trade Enquiries | Chhoti Tokri',
    contactDescription:
      'Contact Chhoti Tokri for product information, wholesale dossiers, and partnership enquiries.',
    privacyTitle: 'Privacy Policy | Chhoti Tokri',
    privacyDescription: 'Privacy policy for visitors to chhotitokri.com. Business legal review pending.',
    termsTitle: 'Terms and Conditions | Chhoti Tokri',
    termsDescription: 'Terms and conditions for use of chhotitokri.com. Business legal review pending.',
  },
} satisfies MessageTree;