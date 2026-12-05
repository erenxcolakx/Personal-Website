import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { Experience } from "../components/Experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Eren Çolak's work and education: front-end intern at Hepsiburada, freelance full stack work for Trakya Rezonans, DeepSport, and Marmara University.",
  alternates: { canonical: "/experience" },
  openGraph: {
    title: "Experience | Eren Çolak",
    description:
      "Eren Çolak's work and education: front-end intern at Hepsiburada, freelance full stack work for Trakya Rezonans, DeepSport, and Marmara University.",
    url: "/experience",
    images: [OG_IMAGE],
  },
};

export default function ExperiencePage() {
  return (
    <>
      <h1 className="sr-only">Experience & Education — Eren Çolak</h1>
      <Experience />
    </>
  );
}
