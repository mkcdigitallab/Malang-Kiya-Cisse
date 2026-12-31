import type { Metadata } from "next";
import { cookies } from "next/headers";

export async function generateMetadata(): Promise<Metadata> {
  const lang = (await cookies()).get("portfolio-lang")?.value === "en" ? "en" : "fr";
  const title = lang === "fr" ? "Mode recruteur | Malang Kiya Cissé" : "Recruiter overview | Malang Kiya Cissé";
  const description = lang === "fr"
    ? "Vue synthétique du profil, des projets et des technologies utilisées ou abordées."
    : "A concise overview of the profile, selected projects and technologies used or explored.";
  const image = lang === "fr" ? "/opengraph-image" : "/opengraph-image-en";
  return {
    title,
    description,
    openGraph: { title, description, images: [image], locale: lang === "fr" ? "fr_SN" : "en_US" },
    twitter: { title, description, images: [image] },
  };
}

export default function RecruiterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
