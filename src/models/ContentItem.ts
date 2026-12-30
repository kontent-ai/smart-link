/**
 * Content item layout used by the live preview update message and by the helpers that apply it.
 *
 * Kontent.ai sends the update message in this layout and the message carries no version, so changing
 * the runtime property names or nesting breaks live preview on already deployed websites.
 * The layout matches the items returned by `@kontent-ai/delivery-sdk` v16. It is intentionally defined
 * here so that the SDK does not depend on any package used to fetch the content.
 */

/**
 * Keep the name and members identical to `ElementType` in `@kontent-ai/delivery-sdk` v16.
 * TypeScript then treats both enums as compatible, so values can be passed between the two packages.
 */
export enum ElementType {
  Asset = "asset",
  Custom = "custom",
  DateTime = "date_time",
  ModularContent = "modular_content",
  MultipleChoice = "multiple_choice",
  Number = "number",
  RichText = "rich_text",
  Taxonomy = "taxonomy",
  Text = "text",
  Unknown = "unknown",
  UrlSlug = "url_slug",
}

export interface ContentItemElement<TValue> {
  name: string;
  type: ElementType;
  value: TValue;
}

// biome-ignore lint/suspicious/noExplicitAny: element values differ by type and consumers provide their own element types
export type ContentItemElements = Record<string, ContentItemElement<any>>;

export interface ContentItemSystemAttributes {
  id: string;
  name: string;
  codename: string;
  type: string;
  lastModified: string;
  language: string;
  sitemapLocations: string[];
  collection: string;
  workflowStep: string | null;
  workflow: string | null;
}

export interface ContentItem<TElements extends ContentItemElements = ContentItemElements> {
  elements: TElements;
  system: ContentItemSystemAttributes;
}

export interface AssetRendition {
  rendition_id: string;
  preset_id: string;
  width: number;
  height: number;
  query: string;
  url: string;
}

export interface Asset {
  name: string;
  type: string;
  size: number;
  description: string | null;
  url: string;
  width: number | null;
  height: number | null;
  renditions: { [renditionPresetCodename: string]: AssetRendition } | null;
}

export interface MultipleChoiceOption {
  name: string;
  codename: string;
}

export interface TaxonomyTerm {
  name: string;
  codename: string;
}

export interface RichTextLink {
  linkId: string;
  codename: string;
  type: string;
  urlSlug: string;
}

export interface RichTextImage {
  imageId: string;
  url: string;
  description: string | null;
  width: number | null;
  height: number | null;
}

export type AssetsElement = ContentItemElement<Asset[]>;

export type CustomElement<TValue = string> = ContentItemElement<TValue>;

export type DateTimeElement = ContentItemElement<string | null> & {
  displayTimeZone: string | null;
};

export type LinkedItemsElement = ContentItemElement<string[]> & {
  linkedItems: ContentItem[];
};

export type MultipleChoiceElement = ContentItemElement<MultipleChoiceOption[]>;

export type NumberElement = ContentItemElement<number | null>;

export type RichTextElement = ContentItemElement<string> & {
  links: RichTextLink[];
  images: RichTextImage[];
  linkedItemCodenames: string[];
  linkedItems: ContentItem[];
};

export type TaxonomyElement = ContentItemElement<TaxonomyTerm[]> & {
  taxonomyGroup: string;
};

export type TextElement = ContentItemElement<string>;

export type UrlSlugElement = ContentItemElement<string>;
