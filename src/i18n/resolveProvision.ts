import type {Provision} from '../data/provisions';
import {PROVISIONS_HI} from '../data/localization/provisions.hi';
import type {AppLocale} from './languages';

function mergeProvision(base: Provision, overlay: Partial<Provision>): Provision {
  return {
    ...base,
    ...overlay,
    specs: {...base.specs, ...overlay.specs},
    specFootnotes: {...base.specFootnotes, ...overlay.specFootnotes},
    productStory: overlay.productStory
      ? {
          title: overlay.productStory.title ?? base.productStory?.title ?? '',
          frenchTitle: base.productStory?.frenchTitle,
          paragraphs:
            overlay.productStory.paragraphs ?? base.productStory?.paragraphs ?? [],
          frenchParagraphs: base.productStory?.frenchParagraphs,
          provenanceNote:
            overlay.productStory.provenanceNote ?? base.productStory?.provenanceNote,
          frenchProvenanceNote: base.productStory?.frenchProvenanceNote,
        }
      : base.productStory,
    featureBadges: overlay.featureBadges ?? base.featureBadges,
    cultivationPoints: overlay.cultivationPoints ?? base.cultivationPoints,
    culinaryPairings: overlay.culinaryPairings ?? base.culinaryPairings,
    gallery: overlay.gallery ?? base.gallery,
  };
}

function applyFrench(base: Provision): Provision {
  return mergeProvision(base, {
    name: base.frenchName ?? base.name,
    shortDescription: base.frenchShortDescription ?? base.shortDescription,
    fullStory: base.frenchFullStory ?? base.fullStory,
    terroirRegion: base.frenchTerroirRegion ?? base.terroirRegion,
    curatorialOverview: base.frenchCuratorialOverview ?? base.curatorialOverview,
    galleryDisclaimer: base.frenchGalleryDisclaimer ?? base.galleryDisclaimer,
    productStory: base.productStory
      ? {
          ...base.productStory,
          title: base.productStory.frenchTitle ?? base.productStory.title,
          paragraphs: base.productStory.frenchParagraphs ?? base.productStory.paragraphs,
          provenanceNote:
            base.productStory.frenchProvenanceNote ?? base.productStory.provenanceNote,
        }
      : undefined,
    specs: {
      productName: base.specs.frenchProductName ?? base.specs.productName,
      origin: base.specs.frenchOrigin ?? base.specs.origin,
      variety: base.specs.frenchVariety ?? base.specs.variety,
      packFormats: base.specs.frenchPackFormats ?? base.specs.packFormats,
      storage: base.specs.frenchStorage ?? base.specs.storage,
      ingredients: base.specs.frenchIngredients ?? base.specs.ingredients,
      millingMethod: base.specs.frenchMillingMethod ?? base.specs.millingMethod,
      shelfLife: base.specs.frenchShelfLife ?? base.specs.shelfLife,
      fssai: base.specs.frenchFssai ?? base.specs.fssai,
    },
    culinaryPairings: base.culinaryPairings.map((p) => ({
      ...p,
      title: p.frenchTitle ?? p.title,
      description: p.frenchDescription ?? p.description,
    })),
    featureBadges: base.featureBadges?.map((b) => ({
      ...b,
      label: b.frenchLabel ?? b.label,
    })),
  });
}

/** Resolve display copy for enabled locales; French data preserved but not in public selector. */
export function getProvisionForLocale(
  base: Provision,
  locale: AppLocale | 'fr',
): Provision {
  if (locale === 'hi') {
    const overlay = PROVISIONS_HI[base.id];
    return overlay ? mergeProvision(base, overlay) : base;
  }
  if (locale === 'fr') {
    return applyFrench(base);
  }
  return base;
}