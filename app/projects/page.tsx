import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { Projects } from "../components/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Eren Çolak: Paneherd (free, open-source VS Code extension for AI coding agents), Trakya Rezonans panel, Hiversion, HitnessLab, DeepSport and more.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | Eren Çolak",
    description:
      "Projects by Eren Çolak: Paneherd (free, open-source VS Code extension for AI coding agents), Trakya Rezonans panel, Hiversion, HitnessLab, DeepSport and more.",
    url: "/projects",
    images: [OG_IMAGE],
  },
};

export default function ProjectsPage() {
  return (
    <>
      <h1 className="sr-only">Projects — Eren Çolak</h1>
      <Projects />
    </>
  );
}
