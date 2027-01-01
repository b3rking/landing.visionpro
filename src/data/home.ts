import type { ContentStatus } from "./site";

/**
 * Home page copy. PLACEHOLDER until approved wording arrives - see
 * CLIENT-QUESTIONS.md and TODO.md §4. Never treat these strings as final.
 */

export interface HeroCopy {
  /** Two poster lines; the second prints in the accent colour. */
  lines: [string, string];
  sentence: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  status: ContentStatus;
}

export const hero: HeroCopy = {
  lines: ["Your fitness", "our priority"],
  sentence: "Expert coaching, modern equipment and a community that shows up.",
  primary: { label: "Start today", href: "/#join" },
  secondary: { label: "See classes", href: "/#classes" },
  status: "placeholder",
};

/** One heading line of a section heading; `accent` prints in the brand orange. */
export interface HeadingLine {
  text: string;
  accent?: boolean;
}

export interface AboutCopy {
  eyebrow: string;
  lines: HeadingLine[];
  sentence: string;
  /** Facility claims - placeholder until the owner confirms them (§1.6). */
  checklist: string[];
  cta: { label: string; href: string };
  status: ContentStatus;
}

export const about: AboutCopy = {
  eyebrow: "About Vision Pro",
  lines: [
    { text: "Stronger." },
    { text: "Healthier." },
    { text: "Happier.", accent: true },
  ],
  sentence:
    "More than a gym: personal coaching, modern facilities and a motivating environment built around your goals.",
  checklist: [
    "State-of-the-art equipment",
    "Certified personal trainers",
    "Clean and safe environment",
    "Personalised workout plans",
    "Support whenever you need it",
  ],
  cta: { label: "Learn more", href: "/#classes" },
  status: "placeholder",
};

export interface SectionIntro {
  eyebrow: string;
  lines: HeadingLine[];
  sentence: string;
  cta?: { label: string; href: string };
  status: ContentStatus;
}

export const classesIntro: SectionIntro = {
  eyebrow: "Our classes",
  lines: [{ text: "Find your" }, { text: "perfect workout", accent: true }],
  sentence:
    "From strength training to high-energy conditioning, there is a class to suit every goal and fitness level.",
  cta: { label: "Explore all classes", href: "/#schedule" },
  status: "placeholder",
};

export const trainersIntro: SectionIntro = {
  eyebrow: "Our trainers",
  lines: [{ text: "Meet our" }, { text: "expert trainers", accent: true }],
  sentence:
    "Learn from certified professionals who are passionate about fitness.",
  cta: { label: "Train with us", href: "/#join" },
  status: "placeholder",
};

export interface BlogTeaserCopy {
  eyebrow: string;
  lines: HeadingLine[];
  sentence: string;
  ctaLabel: string;
  status: ContentStatus;
}

export const blogTeaser: BlogTeaserCopy = {
  eyebrow: "From the blog",
  lines: [{ text: "Fitness tips &" }, { text: "healthy advice", accent: true }],
  sentence:
    "Stay informed with expert tips, workout guides and healthy living advice from the team.",
  ctaLabel: "Read our blog",
  status: "placeholder",
};

export const homeMeta = {
  description:
    "Vision Pro is a gym for strength, conditioning and mobility classes.",
  status: "placeholder" as ContentStatus,
};
