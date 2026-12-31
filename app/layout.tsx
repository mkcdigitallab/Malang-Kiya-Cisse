import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import FrozenBackground from "@/components/FrozenBackground";
import ScrollProgress from "@/components/ScrollProgress";
import MagneticTargets from "@/components/MagneticTargets";
import SeasonProvider, {
  SEASON_BOOT_SCRIPT,
} from "@/components/SeasonProvider";
import LanguageProvider, {
  LANG_BOOT_SCRIPT,
} from "@/components/LanguageProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const lang = (await cookies()).get("portfolio-lang")?.value === "en" ? "en" : "fr";
  const title = lang === "fr"
    ? "Malang Kiya Cissé — Développeur web & mobile full stack"
    : "Malang Kiya Cissé — Full-stack web & mobile developer";
  const description = lang === "fr"
    ? "Portfolio interactif de Malang Kiya Cissé, développeur web et mobile full stack. Projets, technologies et parcours."
    : "Interactive portfolio of Malang Kiya Cissé, full-stack web and mobile developer. Projects, technologies and journey.";
  const image = lang === "fr" ? "/opengraph-image" : "/opengraph-image-en";
  const url = "https://malang-kiya-cisse-portfolio-live.onrender.com";

  return {
    metadataBase: new URL(url),
    title,
    description,
    authors: [{ name: "Malang Kiya Cissé" }],
    openGraph: {
      title,
      description,
      type: "website",
      locale: lang === "fr" ? "fr_SN" : "en_US",
      url,
      siteName: "Malang Kiya Cissé",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const viewport: Viewport = {
  themeColor: "#060e1c",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Run synchronously before hydration to apply the user's stored
            season + language — avoids a flash of the default values. */}
        <script dangerouslySetInnerHTML={{ __html: SEASON_BOOT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT_SCRIPT }} />
      </head>
      <body
        className="min-h-full flex flex-col"
        suppressHydrationWarning
      >
        <LanguageProvider>
          <SeasonProvider>
            <FrozenBackground />
            <ScrollProgress />
            {children}
            <CustomCursor />
            <MagneticTargets />
          </SeasonProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
