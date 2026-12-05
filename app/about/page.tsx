import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { About } from "../components/About";

export const metadata: Metadata = {
  title: "About",
  description:
    "Eren Çolak is a full stack developer in Istanbul and a Marmara University student. React, Next.js, Node.js and Spring Boot; front-end intern at Hepsiburada.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | Eren Çolak",
    description:
      "Eren Çolak is a full stack developer in Istanbul and a Marmara University student. React, Next.js, Node.js and Spring Boot; front-end intern at Hepsiburada.",
    url: "/about",
    images: [OG_IMAGE],
  },
};

export default function AboutPage() {
  return (
    <>
      <h1 className="sr-only">About — Eren Çolak</h1>
      <About />
    </>
  );
}
