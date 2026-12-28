export type VerificationStatus = 'verified_standard' | 'draft_needs_review';

export type ThemeMode = 'dark' | 'sepia' | 'light';

export interface VariantDef {
  key: string;
  label: string;
  description?: string;
}

export interface ContentSection {
  order: number;
  variantKey?: string;
  label: string;
  repeat?: string;
  note?: string;
  arabic: string;
  latin: string;
  translation: string;
}

export interface ZanWirItem {
  id: string;
  babCode: string;
  babTitle: string;
  titleId: string;
  titleAr: string;
  summary: string;
  tags: string[];
  sourceNote: string;
  sourceRef?: string;
  ijazahNote?: string;
  verificationStatus: VerificationStatus;
  variants?: VariantDef[];
  sections: ContentSection[];
}

export interface BabMeta {
  code: string;
  title: string;
  subtitle: string;
  tags: string[];
  statusLabel: string;
  iconName: string;
}

export interface EventPlaylist {
  id: string;
  name: string;
  description?: string;
  itemIds: string[];
  updatedAt: number;
}

export interface ReaderSettings {
  theme: ThemeMode;
  showArabic: boolean;
  showLatin: boolean;
  showTranslation: boolean;
  arabicSize: number; // px, 22 - 44
  scrollSpeed: number; // 1 - 5
}

export const DEFAULT_SETTINGS: ReaderSettings = {
  theme: 'dark',
  showArabic: true,
  showLatin: true,
  showTranslation: true,
  arabicSize: 28,
  scrollSpeed: 2,
};
