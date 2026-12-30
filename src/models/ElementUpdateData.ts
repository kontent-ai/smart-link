import type {
  AssetsElement,
  CustomElement,
  DateTimeElement,
  ElementType,
  LinkedItemsElement,
  MultipleChoiceElement,
  NumberElement,
  RichTextElement,
  TaxonomyElement,
  TextElement,
  UrlSlugElement,
} from "./ContentItem";

type ElementUpdateDataTemplate<TElement, TType extends ElementType> = {
  readonly type: TType;
  readonly data: Omit<TElement, "type" | "name">;
};

export type AssetElementUpdateData = ElementUpdateDataTemplate<AssetsElement, ElementType.Asset>;
export type CustomElementUpdateData = ElementUpdateDataTemplate<
  // biome-ignore lint/suspicious/noExplicitAny: Kept any as it is exported and might introduce breaking change if changed to unknown
  CustomElement<any>,
  ElementType.Custom
>;
export type DatetimeElementUpdateData = ElementUpdateDataTemplate<
  DateTimeElement,
  ElementType.DateTime
>;
export type LinkedItemsElementUpdateData = ElementUpdateDataTemplate<
  LinkedItemsElement,
  ElementType.ModularContent
>;
export type MultipleChoiceElementUpdateData = ElementUpdateDataTemplate<
  MultipleChoiceElement,
  ElementType.MultipleChoice
>;
export type NumberElementUpdateData = ElementUpdateDataTemplate<NumberElement, ElementType.Number>;
export type RichTextElementUpdateData = ElementUpdateDataTemplate<
  RichTextElement,
  ElementType.RichText
>;
export type TaxonomyElementUpdateData = ElementUpdateDataTemplate<
  TaxonomyElement,
  ElementType.Taxonomy
>;
export type TextElementUpdateData = ElementUpdateDataTemplate<TextElement, ElementType.Text>;
export type UrlSlugElementUpdateData = ElementUpdateDataTemplate<
  UrlSlugElement,
  ElementType.UrlSlug
>;

export type ElementUpdateData =
  | AssetElementUpdateData
  | CustomElementUpdateData
  | DatetimeElementUpdateData
  | LinkedItemsElementUpdateData
  | MultipleChoiceElementUpdateData
  | NumberElementUpdateData
  | RichTextElementUpdateData
  | TaxonomyElementUpdateData
  | TextElementUpdateData
  | UrlSlugElementUpdateData;
