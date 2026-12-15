import { HomeContent } from "@/components/home-content";
import { CATALOG_INDEX } from "@/data/catalog";

const STARTER_SLUGS = [
  "prompt-architect",
  "frontend-design",
  "impeccable",
  "skill-creator",
];

export default function HomePage() {
  const starterSkills = STARTER_SLUGS.map((slug) =>
    CATALOG_INDEX.skills.find((item) => item.slug === slug),
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <HomeContent stats={CATALOG_INDEX.stats} starterSkills={starterSkills} />
  );
}
