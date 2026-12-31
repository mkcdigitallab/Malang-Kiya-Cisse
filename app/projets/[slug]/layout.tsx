import type { Metadata } from "next";
import { cookies } from "next/headers";
import { projects } from "@/data/portfolio";

type Props = { params: Promise<{ slug: string }> };

const summariesEn: Record<string, string> = {
  flexedu: "Full-stack learning platform with teacher and learner spaces, assessments and virtual classrooms.",
  "siya-business": "Business application for managing requests, quotes, mockups and order tracking.",
  "signalement-urbain": "Citizen-facing web application for reporting and tracking issues in urban spaces.",
  "atelier-cafe": "Coffee mini-app with a catalogue, favourites, cart, orders and a sign-in flow.",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  const lang = (await cookies()).get("portfolio-lang")?.value === "en" ? "en" : "fr";
  if (!project) return { title: lang === "fr" ? "Projet introuvable" : "Project not found" };

  const title = lang === "en" && slug === "signalement-urbain" ? "Urban Reporting" : project.title;
  const description = lang === "en" ? summariesEn[slug] ?? project.summary : project.summary;
  const image = lang === "fr" ? "/opengraph-image" : "/opengraph-image-en";
  return {
    title: `${title} | Malang Kiya Cissé`,
    description,
    openGraph: { title, description, images: [image], locale: lang === "fr" ? "fr_SN" : "en_US" },
    twitter: { title, description, images: [image] },
  };
}

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
