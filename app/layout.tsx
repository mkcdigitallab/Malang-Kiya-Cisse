import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://malang-kiya-cisse-portfolio.onrender.com"),
  title: {
    default: "Malang Kiya Cissé — Développeur web & mobile",
    template: "%s | Malang Kiya Cissé"
  },
  description: "Portfolio de Malang Kiya Cissé, développeur web et mobile orienté full stack. Projets, compétences et parcours.",
  openGraph: {
    title: "Malang Kiya Cissé — Développeur web & mobile",
    description: "Du besoin métier à l’interface, aux API et aux données.",
    type: "website",
    locale: "fr_SN"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
