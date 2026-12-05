import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { Contact } from "../components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Eren Çolak, full stack developer in Istanbul: email, LinkedIn and GitHub.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Eren Çolak",
    description:
      "Contact Eren Çolak, full stack developer in Istanbul: email, LinkedIn and GitHub.",
    url: "/contact",
    images: [OG_IMAGE],
  },
};

export default function ContactPage() {
  return (
    <>
      <h1 className="sr-only">Contact — Eren Çolak</h1>
      <Contact />
    </>
  );
}
