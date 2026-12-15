import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SkillDetailContent } from "@/components/skill-detail-content";
import { getAllSkillSlugs, getSkillFullBySlug } from "@/data/catalog-server";

export function generateStaticParams() {
  return getAllSkillSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const skill = getSkillFullBySlug(slug);

  if (!skill) {
    return { title: "Skill" };
  }

  return {
    title: `${skill.title} (/${skill.slug})`,
    description: skill.summaryVi,
  };
}

export default async function SkillDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const skill = getSkillFullBySlug(slug);

  if (!skill) {
    notFound();
  }

  return <SkillDetailContent skill={skill} />;
}
