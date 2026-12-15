import {
  CATALOG_INDEX,
  type PackageFileEntry,
  type SkillSummary,
} from "@/data/catalog";
import catalogDetailsJson from "@/data/catalog-details.json";

export interface SkillDetailRecord {
  slug: string;
  whenToUseVi: string;
  whenToUseEn: string;
  notForVi: string[];
  notForEn: string[];
  benefitsVi: string[];
  benefitsEn: string[];
  mechanismVi: string;
  mechanismEn: string;
  webAiPrompt: string | null;
  fullSkillMd: string;
  bodyMarkdown: string;
  files: PackageFileEntry[];
  relatedSlugs: string[];
}

export interface FullSkillItem extends SkillSummary, SkillDetailRecord {
  relatedSkills: SkillSummary[];
}

const detailsMap = catalogDetailsJson as Record<string, SkillDetailRecord>;

export function getAllSkillSlugs(): string[] {
  return CATALOG_INDEX.skills.map((skill) => skill.slug);
}

export function getSkillFullBySlug(slug: string): FullSkillItem | undefined {
  const summary = CATALOG_INDEX.skills.find((skill) => skill.slug === slug);
  const detail = detailsMap[slug];

  if (!summary || !detail) {
    return undefined;
  }

  const relatedSkills = detail.relatedSlugs
    .map((relSlug) =>
      CATALOG_INDEX.skills.find((candidate) => candidate.slug === relSlug),
    )
    .filter((item): item is SkillSummary => Boolean(item));

  return {
    ...summary,
    ...detail,
    relatedSkills,
  };
}
