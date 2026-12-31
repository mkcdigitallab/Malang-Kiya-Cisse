import type { Metadata, Viewport } from "next";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://malang-kiya-cisse-portfolio-live.onrender.com"),
  title: "Malang Kiya Cissé — Développeur web & mobile full stack",
  description:
    "Portfolio interactif de Malang Kiya Cissé, développeur web et mobile full stack. Projets, technologies et parcours.",
  authors: [{ name: "Malang Kiya Cissé" }],
  openGraph: {
    title: "Malang Kiya Cissé — Développeur web & mobile full stack",
    description:
      "Développeur web & mobile full stack: Applications web et mobile, API, bases de données et projets full stack.",
    images: ["/opengraph-image"],
    type: "website",
    locale: "fr_SN",
    url: "https://malang-kiya-cisse-portfolio-live.onrender.com",
    siteName: "Malang Kiya Cissé",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Malang Kiya Cissé — Développeur web & mobile full stack",
    description:
      "Développeur web & mobile full stack: Applications web et mobile, API, bases de données et projets full stack.",
  },
};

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
