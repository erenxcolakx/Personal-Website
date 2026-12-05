// One place for the public address and the facts used in metadata, JSON-LD and llms.txt.
// erenncolak.com redirects to www, so www is the canonical host.
export const SITE_URL = "https://www.erenncolak.com";

export const PERSON = {
  name: "Eren Çolak",
  jobTitle: "Full Stack Developer",
  description:
    "Full stack developer in Istanbul. Builds web platforms with React, Next.js, Node.js and Spring Boot, and makes Paneherd, a free and open-source VS Code extension for running AI coding agents side by side.",
  email: "erenncolak@hotmail.com",
  github: "https://github.com/erenxcolakx",
  linkedin: "https://www.linkedin.com/in/erenncolak",
  image: "/images/Me.jpg",
};

// Social preview (PNG, 1200x630). Every page lists it because a page's own openGraph replaces the parent's.
export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Eren Çolak – Full Stack Developer in Istanbul",
};
