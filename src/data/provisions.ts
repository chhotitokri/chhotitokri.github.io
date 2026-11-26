export type ProvisionCategory = 'rice' | 'oils' | 'honey' | 'spices' | 'fruits' | 'atta';

export const PROVISION_CATEGORY_LABELS: Record<
  ProvisionCategory,
  {en: string; fr: string}
> = {
  rice: {en: 'Rice', fr: 'Riz'},
  oils: {en: 'Oils', fr: 'Huiles'},
  honey: {en: 'Honey', fr: 'Miel'},
  spices: {en: 'Spices', fr: 'Épices'},
  fruits: {en: 'Dehydrated Fruits', fr: 'Fruits Séchés'},
  atta: {en: 'Atta & Whole Wheat Flour', fr: 'Atta & Farine de Blé Complet'},
};

const CATEGORY_FILTER_ORDER: ProvisionCategory[] = [
  'rice',
  'oils',
  'honey',
  'spices',
  'fruits',
  'atta',
];

export function buildCatalogueCategories(lang: 'en' | 'fr') {
  const counts = PROVISIONS.reduce(
    (acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    },
    {} as Record<ProvisionCategory, number>,
  );

  return [
    {
      id: 'all' as const,
      label: lang === 'fr' ? 'Tous les Produits' : 'All Products',
      count: PROVISIONS.length,
    },
    ...CATEGORY_FILTER_ORDER.filter((id) => (counts[id] || 0) > 0).map((id) => ({
      id,
      label: PROVISION_CATEGORY_LABELS[id][lang === 'fr' ? 'fr' : 'en'],
      count: counts[id] || 0,
    })),
  ];
}

export interface ProvisionFeatureBadge {
  label: string;
  frenchLabel?: string;
  dotColor: string;
}

export interface Provision {
  id: string;
  name: string;
  frenchName?: string;
  category: ProvisionCategory;
  monographNumber: string;
  seoTitle?: string;
  seoDescription?: string;
  frenchTerroirRegion?: string;
  featureBadges?: ProvisionFeatureBadge[];
  productStory?: {
    title: string;
    frenchTitle?: string;
    paragraphs: string[];
    frenchParagraphs?: string[];
    provenanceNote?: string;
    frenchProvenanceNote?: string;
  };
  curatorialOverview?: string;
  frenchCuratorialOverview?: string;
  specFootnotes?: {
    productSubtitle?: string;
    frenchProductSubtitle?: string;
    originFootnote?: string;
    frenchOriginFootnote?: string;
    varietyLabel?: string;
    frenchVarietyLabel?: string;
    varietyFootnote?: string;
    frenchVarietyFootnote?: string;
    packFootnote?: string;
    frenchPackFootnote?: string;
    storageFootnote?: string;
    frenchStorageFootnote?: string;
    ingredientsFootnote?: string;
    frenchIngredientsFootnote?: string;
    originLabel?: string;
    frenchOriginLabel?: string;
  };
  hideTerroirDocumentary?: boolean;
  galleryDisclaimer?: string;
  frenchGalleryDisclaimer?: string;
  terroirBadge: string;
  terroirRegion: string;
  shortDescription: string;
  frenchShortDescription?: string;
  fullStory: string;
  frenchFullStory?: string;
  specificationTag: string;
  mainImage: string;
  gallery: {
    title: string;
    label: string;
    url: string;
    caption: string;
  }[];
  specs: {
    productName: string;
    origin: string;
    variety: string;
    packFormats: string;
    storage: string;
    ingredients: string;
    millingMethod?: string;
    shelfLife?: string;
    fssai?: string;
    frenchProductName?: string;
    frenchOrigin?: string;
    frenchVariety?: string;
    frenchPackFormats?: string;
    frenchStorage?: string;
    frenchIngredients?: string;
    frenchMillingMethod?: string;
    frenchShelfLife?: string;
    frenchFssai?: string;
  };
  cultivationPoints: {
    title: string;
    description: string;
    icon: string;
  }[];
  culinaryPairings: {
    title: string;
    description: string;
    frenchTitle?: string;
    frenchDescription?: string;
  }[];
}

export const PROVISIONS: Provision[] = [
  {
    id: 'kala-namak-rice',
    name: 'Kala Namak Rice',
    frenchName: 'Riz Kala Namak Grand Cru',
    category: 'rice',
    monographNumber: 'Monograph #01',
    terroirBadge: 'Buddha Rice • GI Terroir',
    terroirRegion: 'Terai Belt, Siddharthnagar, Uttar Pradesh',
    shortDescription: 'The legendary scented rice cherished since the Shakya republic. Distinct black husk encases a pearl grain that unfurls an extraordinary jasmine-like aroma and soft, non-sticky dining texture.',
    frenchShortDescription: "Riz aromatique d'exception cultivé depuis deux millénaires dans la plaine du Terai. Son écorce sombre révèle un grain perlé au parfum envoûtant de jasmin.",
    fullStory: "Grown along the fertile alluvial plains of eastern Uttar Pradesh, particularly in and around the historic Siddharthnagar region near the Nepal border, Kala Namak rice carries generations of agricultural heritage. Revered in Buddhist lore as a blessed grain gifted by Gautama Buddha, its distinctive dark inky husk encloses a slender pale grain known for its gentle natural fragrance, delicate elongation, and soft, non-sticky dining texture.",
    frenchFullStory: "Cultivé le long des plaines alluviales fertiles de l'est de l'Uttar Pradesh, le riz Kala Namak perpétue deux millénaires de tradition agronomique. Révéré dans la tradition bouddhiste, il exhale à la cuisson une fragrance florale incomparable.",
    specificationTag: 'Aromatic Grade • Raw Aged',
    mainImage: '/assets/aistudio/Image_6_e62c1819.jpeg',
    gallery: [
      {
        title: 'Plate I • Raw Husk & Grain Anatomy',
        label: 'Raw Grain',
        url: '/assets/aistudio/Image_6_e62c1819.jpeg',
        caption: 'Heirloom Kala Namak rice grains in artisanal clay vessel showing distinctive charcoal husks and pearlescent slender kernels.'
      },
      {
        title: 'Plate II • Steamed Culinary Presentation',
        label: 'Cooked Plate',
        url: '/assets/aistudio/Image_5_6e446d7b.jpeg',
        caption: 'Cooked aromatic Kala Namak rice served in a handcrafted clay bowl with desi cow ghee, tempering herbs, and regional brass tableware.'
      },
      {
        title: 'Plate III • Himalayan Terai Alluvial Belt',
        label: 'Terroir',
        url: '/assets/aistudio/Image_1_f5962f74.jpeg',
        caption: 'Golden morning light sweeping across northern Indian agricultural paddy fields during the traditional autumn harvest.'
      }
    ],
    specs: {
      productName: 'Kala Namak Rice (Buddha Rice)',
      origin: 'Siddharthnagar, Uttar Pradesh, India',
      variety: 'Indigenous Heirloom Aromatic Oryza sativa',
      packFormats: '500 g & 1 kg Luxury Cartons / 25 kg Jute Export Sacks',
      storage: 'Store in airtight container in a cool, dry pantry away from direct moisture.',
      ingredients: '100% Pure Heirloom Kala Namak Rice Grains (Raw Aged, Non-Polished)'
    },
    cultivationPoints: [
      {
        title: 'Seasonal Cultivation',
        description: 'Cultivated in strict alignment with the south-west monsoon rains, allowing the grain panicles to ripen slowly in the temperate autumn sun.',
        icon: 'water_drop'
      },
      {
        title: 'Himalayan Alluvial Soils',
        description: 'Nourished by the mineral-rich sediment carried by snow-fed Himalayan streams through northern Uttar Pradesh terroirs.',
        icon: 'grass'
      },
      {
        title: 'Gentle Low-Friction Milling',
        description: 'Carefully dehusked on small-batch stone mills to preserve the essential oil layer, natural nutrient profile, and fragile floral volatiles.',
        icon: 'agriculture'
      }
    ],
    culinaryPairings: [
      {
        title: 'Steamed with Desi Ghee',
        description: 'Simmer gently in fresh spring water and fold through a teaspoon of cultured A2 cow ghee and sea salt to highlight the grain’s natural floral aroma.'
      },
      {
        title: 'Fragrant Pulao & Awadhi Khichdi',
        description: 'Its non-sticky grain separation makes it ideal for delicate Awadhi saffron pulao, gentle winter khichdi, and slow-braised festive dishes.'
      },
      {
        title: 'With Regional Dals & Curries',
        description: 'A sublime companion to yellow tadka dal, slow-simmered Kashmiri morel curries, and spiced coastal broths.'
      }
    ]
  },
  {
    id: 'mustard-oil',
    name: 'Traditional Mustard Oil',
    frenchName: 'Huile de Moutarde Pressée à Froid',
    category: 'oils',
    monographNumber: 'Monograph #02',
    terroirBadge: 'First Cold Extraction',
    terroirRegion: 'Chambal Valley & Rajasthan',
    shortDescription: 'Extracted via slow wooden rotary presses from small-batch brown mustard seeds. Unrefined and minimally settled, preserving its iconic sharp pungency, high smoke point, and restorative character.',
    frenchShortDescription: 'Extraite sur meule de bois traditionnelle kachi ghani. Non raffinée, elle offre une vivacité et un piquant incomparables pour les cuissons de haute gastronomie.',
    fullStory: 'In the arid, sun-baked landscape of the Chambal Valley and eastern Rajasthan, heirloom Brassica juncea seeds have been cultivated for centuries. Our mustard oil is pressed through traditional wooden rotary expellers (Kohlu) at cold temperatures under 40°C. This gentle physical method retains the precious natural allyl isothiocyanate compound that gives the oil its legendary pungency and golden viscosity.',
    frenchFullStory: 'Dans la vallée du Chambal, les graines de moutarde brune sont cueillies à maturité puis pressées à froid sur des moulins en bois séculaires.',
    specificationTag: 'Wooden Kolhu • Unfiltered',
    mainImage: '/assets/aistudio/Image_14_1eae4f68.jpeg',
    gallery: [
      {
        title: 'Plate I • First Press Cold Extraction',
        label: 'Golden Pour',
        url: '/assets/aistudio/Image_14_1eae4f68.jpeg',
        caption: 'Warm golden stream of slow-pressed artisanal mustard oil pouring into an antique flacon surrounded by whole brown brassica seeds.'
      },
      {
        title: 'Plate II • The Hearth Kitchen',
        label: 'Culinary Craft',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4J_sG2p-aPc_C__ClWshSl8PF48EYGqC_1NqyzBKf-o9X27_8Urrv3hAIRei2EZ-d7spFAOAc7l82X5gORBnZcyxIOosdHMvDNiFJ2juus005BBDNthnt8s-rvfMZmSawskRJXh5R-iKqZV7jC5rQ2ukZeQZfU-MmKEmg-q5uEUQ030VululA1Xq59twJxepFapGJnrntD_9rTYdOrOOOi1pC7nwPxov3WAVabYvRixuzxmqkVxun',
        caption: 'Cast iron cookware and warm aromatic mustard oil in a traditional northern Indian culinary kitchen.'
      }
    ],
    specs: {
      productName: 'Kachi Ghani Cold-Pressed Mustard Oil',
      origin: 'Chambal Valley, Rajasthan / Madhya Pradesh border',
      variety: 'Heirloom Native Brown Mustard (Brassica juncea)',
      packFormats: '500 ml & 1 Litre Amber Glass Bottles / 5L Food-grade Tins',
      storage: 'Store in cool ambient pantry away from direct solar radiation.',
      ingredients: '100% Single-Origin Cold-Pressed Mustard Seed Oil'
    },
    cultivationPoints: [
      {
        title: 'Wood Expeller (Kolhu)',
        description: 'Single slow mechanical pressing without hydraulic heating, chemical solvents, or artificial refining agents.',
        icon: 'settings_slow_motion'
      },
      {
        title: 'High Smoke Point',
        description: 'Unrefined natural smoke point of ~250°C, making it exceptional for flash-tempering, deep pan roasts, and marinades.',
        icon: 'local_fire_department'
      },
      {
        title: 'Natural Anti-Microbial Properties',
        description: 'Rich in natural glucosinolates and essential fatty acids that have safeguarded Indian pickles and cures for centuries.',
        icon: 'verified_user'
      }
    ],
    culinaryPairings: [
      {
        title: 'Bengali Fish & Mustard Maach',
        description: 'The irreplaceable foundation of Shorshe Ilish, Macher Jhol, and roasted pumpkin curries.'
      },
      {
        title: 'Pickling & Seasonal Achaar',
        description: 'Cures raw green mangoes, whole red chillies, and winter root vegetables into shelf-stable culinary condiments.'
      },
      {
        title: 'Rustic Sautéing & Tadka',
        description: 'Smoked lightly until wispy, then tempered with panch phoron for greens, lentils, and roasted potatoes.'
      }
    ]
  },
  {
    id: 'forest-honey',
    name: 'Pure Forest Honey',
    frenchName: 'Miel Sauvage des Forêts Vierges',
    category: 'honey',
    monographNumber: 'Monograph #03',
    terroirBadge: 'Wild Multi-Flora Nectar',
    terroirRegion: 'Western Ghats & Shola Tracts',
    shortDescription: 'Naturally gathered by indigenous tribal apiarists from blooming high-altitude wildflowers. Unheated, raw, and gravity-strained, retaining pure pollen grains, deep amber notes, and active enzymes.',
    frenchShortDescription: 'Récolté par les tribus indigènes dans les sanctuaires écologiques des Ghats occidentaux. Brut, non chauffé et chargé de pollens rares.',
    fullStory: 'Harvested in the cloud-forests of the Nilgiri Biosphere and deep Western Ghats, this wild multifloral honey is foraged by wild giant rock bees (Apis dorsata). Indigenous gatherers from the Kurumba and Kattunayakan communities scale ancient hardwood canopies using hand-knotted forest vines. The nectar incorporates blossoms of medicinal wild flora, eucalyptus, and rare kurunji flowers.',
    frenchFullStory: 'Ce nectar précieux provient des ruches sauvages perchées sur les falaises sacrées des monts Nilgiri. Les artisans récoltants préservent les équilibres biologiques.',
    specificationTag: 'Unheated • Raw Enriched',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRMNCHio2-Pz0ll6QIO-nmWZTfLbcyHHzQgu83go3sA0u6SP33qL7epfupnEYLqz2PtWgB-z3HZKOv3HAR4OOnBUGCNQ4MoDpo1LZRhtXVgUTA63B3Tg68gKpJMySda6GZh8O3R4CL2yM9Dm5di3Km30LzIpdAbILhE0KQwbwHa4Oi738G-elHFIGjnYSSEWyrxkOea9FlfI4HvbNO7rYlX6PozqH99wt3v6vkxTSecqPMMFks2LxT',
    gallery: [
      {
        title: 'Plate I • Amber Wild Nectar',
        label: 'Apothecary Jar',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRMNCHio2-Pz0ll6QIO-nmWZTfLbcyHHzQgu83go3sA0u6SP33qL7epfupnEYLqz2PtWgB-z3HZKOv3HAR4OOnBUGCNQ4MoDpo1LZRhtXVgUTA63B3Tg68gKpJMySda6GZh8O3R4CL2yM9Dm5di3Km30LzIpdAbILhE0KQwbwHa4Oi738G-elHFIGjnYSSEWyrxkOea9FlfI4HvbNO7rYlX6PozqH99wt3v6vkxTSecqPMMFks2LxT',
        caption: 'Unfiltered raw forest honey catching morning sunlight alongside natural honeycomb and wooden dipper.'
      },
      {
        title: 'Plate II • The Shola Mist Canopy',
        label: 'Wild Ecosystem',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXr5mE9wUqIwB2PWvm5NsmCJpEe1qFjE2eghNTrSPGLRf3kgxDJmID91C7z7I3KYDbCSpEA-boz_4Qro4iw0tfRdkdDlWE97QxfColkFtHVBHcvRRbBCr5VW7e0St6Bh1ze87CzZFFZY9Gdz4I6LFxVjEVCEcltZvNOBC5J0SWUzqAP7J_-O2JRJGJKmtYNTf0EVHHPMaYOGEy5hyEEGCjmDbw3a7Qu8hR0wPX6hpKZgXxMt_OlEQM',
        caption: 'Misty blue Shola valleys in the Nilgiri biosphere reserve where native flora flourishes untouched.'
      }
    ],
    specs: {
      productName: 'Raw Single-Origin Wild Forest Honey',
      origin: 'Nilgiri Biosphere Reserve & Western Ghats, India',
      variety: 'Multifloral Wild Forest (Apis dorsata forage)',
      packFormats: '350 g & 700 g Heavyweight Ceramic & Glass Apothecary Jars',
      storage: 'Room temperature; avoid refrigeration. Crystallization is a natural mark of raw purity.',
      ingredients: '100% Raw Unpasteurized Wild Forest Honey'
    },
    cultivationPoints: [
      {
        title: 'Gentle Gravity Straining',
        description: 'Never micro-filtered or heat-treated; strained purely through natural organic muslin to keep living enzymes and bee pollen intact.',
        icon: 'filter_alt'
      },
      {
        title: 'Tribal Stewardship',
        description: 'Harvested in partnership with forest tribes who follow sustainable harvesting cycles leaving sufficient honey for hive regeneration.',
        icon: 'handshake'
      },
      {
        title: 'Complex Botanical Terroir',
        description: 'Tasting notes shift with each seasonal bloom from deep molasses and forest resin to wildflower caramel and woody spice.',
        icon: 'spa'
      }
    ],
    culinaryPairings: [
      {
        title: 'Artisanal Cheeses & Curds',
        description: 'Drizzles over aged pecorino, fresh buffalo mozzarella, or thick Greek-style hung curd with toasted pistachios.'
      },
      {
        title: 'Morning Teas & Herbal Infusions',
        description: 'Stirred into single-estate Darjeeling teas or warm tulsi infusions after cooling slightly.'
      },
      {
        title: 'Pastry & Savoury Glazes',
        description: 'Brings botanical depth to roasted winter squashes, duck breast reductions, and sourdough tartines.'
      }
    ]
  },
  {
    id: 'turmeric',
    name: 'Sun-Dried Turmeric',
    frenchName: 'Curcuma Séché au Soleil',
    category: 'spices',
    monographNumber: 'Monograph #04',
    terroirBadge: 'High Curcumin Selection',
    terroirRegion: 'Lakadong & Waigaon Heritage',
    shortDescription: 'Selected for exceptional natural curcumin concentrations. Traditionally sun-cured on open slate courtyards and stone-pulverized at low friction to preserve fragile essential volatile oils.',
    frenchShortDescription: 'Curcuma précieux de la variété Lakadong, réputé pour sa concentration exceptionnelle en curcumine (7,5%) et son éclat vermillon.',
    fullStory: 'From the rain-drenched valleys of the Jaintia Hills in Meghalaya and ancestral soil pockets in Waigaon, our turmeric rhizomes are cultivated without synthetic fertilizers. The cool mountain air and organic forest humus foster an extraordinary curcumin potency reaching between 7.2% and 8%. Sun-cured on woven slate terraces, the rhizomes retain their aromatic volatile turmerones.',
    frenchFullStory: 'Récolté à flanc de colline dans le Meghalaya, ce curcuma sauvage est lentement séché sur nattes de bambou.',
    specificationTag: 'Stone Milled • 7.5% Curcumin',
    mainImage: '/assets/aistudio/Image_18_2f75cd1c.jpeg',
    gallery: [
      {
        title: 'Plate I • Terraced Powder & Sun-Cured Rhizomes',
        label: 'Pure Spice',
        url: '/assets/aistudio/Image_18_2f75cd1c.jpeg',
        caption: 'Stone-ground golden-orange turmeric powder displayed beside whole sun-cured mother roots on raw jute.'
      }
    ],
    specs: {
      productName: 'High-Potency Lakadong Turmeric Powder',
      origin: 'Jaintia Hills, Meghalaya & Waigaon, Maharashtra, India',
      variety: 'Curcuma longa (Lakadong Heirloom Strain)',
      packFormats: '250 g & 500 g Foil-Lined Archival Tins',
      storage: 'Keep sealed in dark, cool conditions to preserve active curcumin compounds.',
      ingredients: '100% Pure Ground Lakadong Turmeric Root'
    },
    cultivationPoints: [
      {
        title: '7.5% Natural Curcumin',
        description: 'Triple the concentration of commercial commodity turmeric, granting intense botanical hue and therapeutic potency.',
        icon: 'stars'
      },
      {
        title: 'Slow Stone Pulverization',
        description: 'Milled at sub-45°C friction temperatures to ensure natural aromatic terpenes do not evaporate during processing.',
        icon: 'circle'
      },
      {
        title: 'Unadulterated Zero-Additive',
        description: 'Free of lead chromate, cornstarch fillers, or synthetic dyes. Laboratory certified for pure botanical lineage.',
        icon: 'verified'
      }
    ],
    culinaryPairings: [
      {
        title: 'Golden Milk & Golden Broths',
        description: 'Whisked with hot milk, black pepper, and crushed green cardamom for the iconic nourishing golden elixir.'
      },
      {
        title: 'Heirloom Sabzis & Lentil Stews',
        description: 'A pinch creates vibrant saffron clarity and deep earthy warmth in everyday north Indian home cooking.'
      },
      {
        title: 'Pickling Marinades & Ferments',
        description: 'Vitalizing colour and natural preservation in fresh ginger-turmeric brines and vegetable krauts.'
      }
    ]
  },
  {
    id: 'dehydrated-fruits',
    name: 'Sun-Ripened Dehydrated Fruits',
    frenchName: 'Fruits Séchés au Soleil Équitable',
    category: 'fruits',
    monographNumber: 'Monograph #05',
    terroirBadge: 'Zero Refined Additives',
    terroirRegion: 'Konkan Coast & Nilgiris',
    shortDescription: 'Seasonal Indian mangoes, Queen pineapples, and mountain fruits sliced at the exact peak of brix maturity. Gently dehydrated at low thermal velocity to lock in tartness, fiber, and sunlit color.',
    frenchShortDescription: 'Mangues Alphonso et ananas Queen cueillis à parfaite maturité, séchés doucement à basse température sans sucre ajouté.',
    fullStory: 'Tree-ripened Alphonso and Ratnagiri mangoes, sweet Queen pineapples from Assam, and wild mountain figs are gathered at the zenith of their natural sugar cycle. Without sulfur dioxide, preservatives, or added refined syrups, they undergo gentle solar dehydration in hygienic thermal chambers that evaporate moisture while concentrating intense fruit essence.',
    frenchFullStory: 'Les fruits les plus gorgés de soleil d’Inde du Sud, séchés sans aucun additif pour une concentration maximale des saveurs.',
    specificationTag: 'Pure Botanical Sweetness',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCm9dKT7JSA1UbB0_L4PaIuFPnKC865gvcdN1xp7521Gc-Gp0AesAU05cqVgpcnc-NcbxjtY0aie6hsU3rSzya8xuvH69kp9XOtumqCDxrOGf5PeBpAcj3lbQFJ7m-u7etsqP_2dZkcrwNHd3_GnR3BIddkArQXL4B5zvDF1QPGeqWUudtCsiZySfnimEKWIrguu3x4puVtOt3FKDR2wZD3pmLxlrbHqSj4qjyIiFWXndDwD5sLwLRn',
    gallery: [
      {
        title: 'Plate I • Sunlit Orchard Harvest',
        label: 'Dried Fruits',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCm9dKT7JSA1UbB0_L4PaIuFPnKC865gvcdN1xp7521Gc-Gp0AesAU05cqVgpcnc-NcbxjtY0aie6hsU3rSzya8xuvH69kp9XOtumqCDxrOGf5PeBpAcj3lbQFJ7m-u7etsqP_2dZkcrwNHd3_GnR3BIddkArQXL4B5zvDF1QPGeqWUudtCsiZySfnimEKWIrguu3x4puVtOt3FKDR2wZD3pmLxlrbHqSj4qjyIiFWXndDwD5sLwLRn',
        caption: 'Golden Alphonso mango ribbons and dehydrated pineapples resting on antique deckle-edged paper.'
      }
    ],
    specs: {
      productName: 'Solar Dehydrated Peak-Season Fruits',
      origin: 'Konkan Coast (Maharashtra) & Foothills of Nilgiris',
      variety: 'Alphonso Mango, Queen Pineapple, Wild Figs',
      packFormats: '150 g & 300 g Resealable Matte Craft Pouches',
      storage: 'Keep in dry, ambient conditions away from heat and direct sunlight.',
      ingredients: '100% Single-Ingredient Fruit (Zero Added Sugar, Non-Sulfured)'
    },
    cultivationPoints: [
      {
        title: 'Tree-Ripened Brix Selection',
        description: 'Picked strictly upon natural branch maturity when natural fructose, aromas, and pectin are at their sweetest.',
        icon: 'wb_sunny'
      },
      {
        title: 'Low Thermal Dehydration',
        description: 'Moisture extracted under 48°C to retain raw enzymatic integrity, bright fruit color, and chewable fiber.',
        icon: 'air'
      },
      {
        title: 'Zero Chemical Treatment',
        description: 'Never treated with sulfur dioxide for bleaching, synthetic citric acid, or glucose washes.',
        icon: 'eco'
      }
    ],
    culinaryPairings: [
      {
        title: 'Gastronomy & Charcuterie Boards',
        description: 'An elegant counterpoint to washed-rind cheeses, cured meats, and roasted walnuts.'
      },
      {
        title: 'Artisan Baking & Confectionery',
        description: 'Folded into brioche loaves, sourdough bannetons, or soaked in aged rum for holiday cakes.'
      },
      {
        title: 'Everyday Wholesome Nourishment',
        description: 'Clean pocket snack for active travel, tea rituals, or morning granola bowls.'
      }
    ]
  },
  {
    id: 'whole-wheat-atta',
    name: 'Whole Wheat Atta',
    frenchName: 'Atta de Blé Complet',
    category: 'atta',
    monographNumber: 'Monograph #06',
    seoTitle: 'Whole Wheat Atta | Chhoti Tokri',
    seoDescription:
      'Discover Chhoti Tokri Whole Wheat Atta, a quality-focused Indian kitchen staple. Explore product details, sourcing and packaging information.',
    terroirBadge: 'Traditionally Milled • Pantry Essential',
    terroirRegion: 'Atta & Whole Wheat Flour',
    frenchTerroirRegion: 'Atta & Farine de Blé Complet',
    shortDescription:
      'Carefully selected whole wheat, processed into everyday flour with attention to grain quality, milling consistency and freshness. A staple Indian kitchen essential, made with a focus on dependable sourcing and quality.',
    frenchShortDescription:
      'Blé complet sélectionné avec soin, transformé en farine du quotidien en accordant une attention à la qualité des grains, à la régularité de la mouture et à la fraîcheur. Un incontournable de la cuisine indienne, axé sur un approvisionnement fiable et une qualité maîtrisée.',
    fullStory:
      'Traditionally Milled Whole Wheat Atta begins with whole wheat chosen for consistent grain character and dependable kitchen performance. Our focus is on thoughtful sourcing, controlled milling, and packaging that helps preserve freshness for everyday rotis, parathas, and household baking. Verified details on wheat variety, sourcing region, milling method, pack sizes, and regulatory labelling will be published here as they are confirmed with suppliers.',
    frenchFullStory:
      'L’atta de blé complet est préparé à partir de blé entier sélectionné pour son caractère régulier et ses usages quotidiens. L’accent est mis sur l’approvisionnement, la mouture maîtrisée et un conditionnement adapté à la fraîcheur. Les informations vérifiées sur la variété, la provenance, la mouture, les formats et l’étiquetage réglementaire seront publiées dès confirmation avec nos partenaires.',
    specificationTag: 'Whole Wheat Flour • Details Pending',
    featureBadges: [
      {label: 'Whole Wheat Flour', frenchLabel: 'Farine de Blé Complet', dotColor: '#B88A3B'},
      {label: 'Quality Focus', frenchLabel: 'Qualité Maîtrisée', dotColor: '#174D32'},
      {label: 'Details Pending', frenchLabel: 'Détails à Confirmer', dotColor: '#727E77'},
    ],
    curatorialOverview:
      'An everyday Indian pantry staple presented with the same editorial care as our terroir provisions. Pack sizes, trade formats, and verified specification sheets will be shared on enquiry as supplier documentation is finalised.',
    frenchCuratorialOverview:
      'Un incontournable du garde-manger indien, présenté avec le même soin éditorial que nos autres denrées. Formats, offres pro et fiches techniques vérifiées seront communiqués sur demande lorsque la documentation fournisseur sera finalisée.',
    productStory: {
      title: 'Quality, Milling & Everyday Use',
      frenchTitle: 'Qualité, Mouture & Usage Quotidien',
      paragraphs: [
        'Whole Wheat Atta is the foundation of countless Indian meals — soft rotis, layered parathas, and simple home baking. We approach this staple with the same discipline we apply across the Chhoti Tokri catalogue: clear product information, careful partner selection, and no unverified marketing claims.',
        'Sourcing, milling parameters, batch checks, and traceability workflows are being documented with suppliers. Until those details are verified, fields marked “To be confirmed” remain editable in our product dossier rather than stated as fact.',
        'Packaging formats listed below are proposed for planning purposes only and do not represent confirmed commercial availability until approved by the business.',
      ],
      frenchParagraphs: [
        'L’atta de blé complet accompagne rotis, parathas et pâtisseries maison. Nous le traitons avec la même rigueur que le reste du catalogue : informations claires, partenaires choisis avec soin, et aucune allégation non vérifiée.',
        'L’approvisionnement, les paramètres de mouture, les contrôles de lot et la traçabilité sont en cours de documentation avec les fournisseurs. Les champs « À confirmer » restent modifiables jusqu’à validation.',
        'Les formats de conditionnement proposés ci-dessous servent à la planification et ne reflètent pas une disponibilité commerciale confirmée tant qu’ils ne sont pas approuvés.',
      ],
      provenanceNote:
        'Wheat sourcing region and milling facility details are pending supplier confirmation. Contact us for the latest dossier status.',
      frenchProvenanceNote:
        'La région d’approvisionnement en blé et les détails de mouture sont en attente de confirmation fournisseur. Contactez-nous pour l’état du dossier.',
    },
    mainImage: '/assets/products/Rustic-Wheat-Flour-Milling-Still-Life.png',
    gallery: [
      {
        title: 'Plate I • Whole Wheat Atta Still Life',
        label: 'Atta',
        url: '/assets/products/Rustic-Wheat-Flour-Milling-Still-Life.png',
        caption:
          'Whole wheat grains and freshly milled atta in warm natural light. Any traditional equipment shown is for editorial context only; confirmed milling method will be published when verified with suppliers.',
      },
    ],
    specs: {
      productName: 'Whole Wheat Atta',
      frenchProductName: 'Atta de Blé Complet',
      origin: 'Wheat sourcing region: To be confirmed',
      frenchOrigin: 'Région d’approvisionnement en blé : À confirmer',
      variety: 'Grain variety: To be confirmed',
      frenchVariety: 'Variété de grain : À confirmer',
      millingMethod: 'Milling method: To be confirmed',
      frenchMillingMethod: 'Méthode de mouture : À confirmer',
      packFormats:
        'Proposed pack sizes (pending commercial confirmation): 1 kg, 5 kg, 10 kg',
      frenchPackFormats:
        'Formats proposés (en attente de confirmation commerciale) : 1 kg, 5 kg, 10 kg',
      storage: 'Storage instructions: To be confirmed',
      frenchStorage: 'Instructions de conservation : À confirmer',
      shelfLife: 'Shelf life: To be confirmed',
      frenchShelfLife: 'Durée de conservation : À confirmer',
      ingredients: 'Whole wheat flour (composition details to be confirmed)',
      frenchIngredients: 'Farine de blé complet (détails de composition à confirmer)',
      fssai: 'FSSAI details: To be added after verification',
      frenchFssai: 'Informations FSSAI : À ajouter après vérification',
    },
    specFootnotes: {
      productSubtitle: 'Everyday whole wheat flour — verified specifications pending',
      frenchProductSubtitle: 'Farine de blé complet du quotidien — spécifications en cours de validation',
      originLabel: 'Wheat Sourcing',
      frenchOriginLabel: 'Approvisionnement en Blé',
      originFootnote: 'Regional sourcing will be published once verified with suppliers.',
      frenchOriginFootnote: 'La provenance régionale sera publiée après vérification fournisseur.',
      varietyLabel: 'Grain Variety',
      frenchVarietyLabel: 'Variété de Grain',
      varietyFootnote: 'Variety and grading details pending laboratory and supplier records.',
      frenchVarietyFootnote: 'Variété et classement en attente des dossiers fournisseur.',
      packFootnote: 'Formats listed are proposed, not confirmed for retail or export.',
      frenchPackFootnote: 'Formats proposés à titre indicatif, non confirmés pour la vente.',
      storageFootnote: 'Final pantry guidance will follow packaging and climate testing.',
      frenchStorageFootnote: 'Consignes finales après validation du conditionnement.',
      ingredientsFootnote: 'Ingredient statement pending label artwork and regulatory review.',
      frenchIngredientsFootnote: 'Liste d’ingrédients en attente de l’étiquetage réglementaire.',
    },
    hideTerroirDocumentary: true,
    galleryDisclaimer:
      'Photography shown is an editorial placeholder until verified product photography is available. No health, organic, or certification claims are implied by this image.',
    frenchGalleryDisclaimer:
      'La photographie est un visuel provisoire en attendant les prises de vue produit vérifiées. Aucune allégation santé, bio ou certification n’est suggérée.',
    cultivationPoints: [
      {
        title: 'Dependable Sourcing',
        description:
          'Wheat lots are selected with attention to grain quality and supply consistency. Partner documentation and traceability checkpoints are being finalised.',
        icon: 'agriculture',
      },
      {
        title: 'Milling Consistency',
        description:
          'Milling parameters will be confirmed with the processor. Our goal is even granulation suited to everyday Indian breads and home cooking.',
        icon: 'grain',
      },
      {
        title: 'Freshness & Packaging',
        description:
          'Pack formats under review include 1 kg, 5 kg, and 10 kg options. Final materials and shelf-life guidance follow supplier and packaging trials.',
        icon: 'inventory_2',
      },
    ],
    culinaryPairings: [
      {
        title: 'Soft Rotis & Phulkas',
        frenchTitle: 'Rotis & Phulkas Moelleux',
        description:
          'Everyday hearth breads that rely on consistent flour hydration and gentle kneading.',
        frenchDescription:
          'Pains du quotidien qui demandent une hydratation régulière de la pâte et un pétrissage doux.',
      },
      {
        title: 'Layered Parathas',
        frenchTitle: 'Parathas Feuilletés',
        description: 'Folded, pan-toasted flatbreads for breakfasts and family meals.',
        frenchDescription: 'Galettes feuilletées, dorées à la poêle, pour petits-déjeuners et repas familiaux.',
      },
      {
        title: 'Home Baking & Batters',
        frenchTitle: 'Pâtisserie Maison & Pâtes',
        description:
          'Simple cakes, griddle batters, and thickening for regional comfort foods.',
        frenchDescription:
          'Gâteaux simples, pâtes à crêpes et liaisons pour plats réconfortants régionaux.',
      },
    ],
  },
];
