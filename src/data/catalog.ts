import catalogIndexJson from "@/data/catalog-index.json";
import type { LanguagePreference } from "@/lib/preferences";

export type CollectionType = "originals" | "ecosystem" | "core";
export type DomainType =
  | "ai-agents"
  | "web-design"
  | "gamedev"
  | "docs-media"
  | "engineering";
export type SkillAvailability =
  | "portable"
  | "antigravity-installable"
  | "antigravity-builtin";
export type PluginScope = "portable" | "antigravity-builtin";

export interface SkillSummary {
  slug: string;
  name: string;
  title: string;
  collection: CollectionType;
  domain: DomainType;
  availability: SkillAvailability;
  downloadable: boolean;
  antigravityOnly: boolean;
  webAiReady: boolean;
  plugin: string | null;
  summaryVi: string;
  summaryEn: string;
  fileCount: number;
  packageSizeKb: number;
  zipUrl: string | null;
  featured: boolean;
}

export interface StackSkillRef {
  name: string;
  slug: string | null;
}

export interface StackItem {
  id: string;
  titleVi: string;
  titleEn: string;
  whenVi: string;
  whenEn: string;
  skills: StackSkillRef[];
  plugins: string[];
  mcps: string[];
  orderVi: string[];
  orderEn: string[];
}

export interface PublicPlugin {
  name: string;
  scope: PluginScope;
  displayNameVi: string;
  displayNameEn: string;
  version: string;
  categoryVi: string;
  categoryEn: string;
  descriptionVi: string;
  descriptionEn: string;
  skillSlugs: string[];
  mcpsCount: number;
  installHintVi: string;
  installHintEn: string;
}

export interface PublicMcpTool {
  name: string;
  summaryVi: string;
  summaryEn: string;
}

export interface PackageFileEntry {
  path: string;
  sizeBytes: number;
}

export interface PublicMcp {
  id: string;
  name: string;
  titleVi: string;
  titleEn: string;
  version: string;
  transport: "http" | "stdio";
  runtimeVi: string;
  runtimeEn: string;
  descriptionVi: string;
  descriptionEn: string;
  toolsCount: number;
  tools: PublicMcpTool[];
  fileCount: number;
  packageSizeKb: number;
  zipUrl: string;
  configUrl: string;
  files: PackageFileEntry[];
  configSnippetVi: string;
  configSnippetEn: string;
  installStepsVi: string[];
  installStepsEn: string[];
  verifyTipVi: string;
  verifyTipEn: string;
}

export interface CatalogStats {
  totalSkills: number;
  portableCount: number;
  webAiCount: number;
  antigravityOnlyCount: number;
  antigravityBuiltinCount: number;
  antigravityInstallableCount: number;
  originalsCount: number;
  ecosystemCount: number;
  coreCount: number;
  totalPlugins: number;
  portablePluginsCount: number;
  antigravityPluginsCount: number;
  totalMcps: number;
  totalStacks: number;
}

export interface CatalogIndexData {
  stats: CatalogStats;
  skills: SkillSummary[];
  stacks: StackItem[];
  plugins: PublicPlugin[];
  mcps: PublicMcp[];
}

const COLLECTION_LABELS_I18N: Record<
  LanguagePreference,
  Record<CollectionType, string>
> = {
  vi: {
    originals: "Bộ sưu tập gốc",
    ecosystem: "Tiện ích mở rộng",
    core: "Kỹ năng nền tảng",
  },
  en: {
    originals: "Kohaku Originals",
    ecosystem: "Plugin Ecosystem",
    core: "Core Runtime",
  },
};

const DOMAIN_LABELS_I18N: Record<
  LanguagePreference,
  Record<DomainType, string>
> = {
  vi: {
    "ai-agents": "AI & Tự động hóa",
    "web-design": "Web & Giao diện",
    gamedev: "Phát triển trò chơi",
    "docs-media": "Tài liệu & Đa phương tiện",
    engineering: "Kỹ thuật & Kiểm thử",
  },
  en: {
    "ai-agents": "AI & Agents",
    "web-design": "Web & UI Design",
    gamedev: "Game Development",
    "docs-media": "Docs & Media",
    engineering: "Engineering & QA",
  },
};

export function getCollectionLabel(
  collection: CollectionType,
  lang: LanguagePreference,
): string {
  return COLLECTION_LABELS_I18N[lang][collection];
}

export function getDomainLabel(
  domain: DomainType,
  lang: LanguagePreference,
): string {
  return DOMAIN_LABELS_I18N[lang][domain];
}

export const CATALOG_INDEX = catalogIndexJson as CatalogIndexData;
