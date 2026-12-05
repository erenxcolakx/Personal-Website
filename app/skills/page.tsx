import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { Skills } from "../components/Skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Eren Çolak's skills: React, Next.js, TypeScript, Node.js, Spring Boot, PostgreSQL, Python, Docker and data analysis.",
  alternates: { canonical: "/skills" },
  openGraph: {
    title: "Skills | Eren Çolak",
    description:
      "Eren Çolak's skills: React, Next.js, TypeScript, Node.js, Spring Boot, PostgreSQL, Python, Docker and data analysis.",
    url: "/skills",
    images: [OG_IMAGE],
  },
};

export default function SkillsPage() {
  return (
    <>
      <h1 className="sr-only">Skills — Eren Çolak</h1>
      <Skills />
    </>
  );
}
