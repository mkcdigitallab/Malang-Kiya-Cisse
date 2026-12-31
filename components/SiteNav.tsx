import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function SiteNav() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Accueil — Malang Kiya Cissé">
        <span className="brand-mark">M<span>K</span></span>
        <span className="brand-copy"><strong>MKC</strong><small>DIGITAL PROFILE</small></span>
      </Link>
      <nav className="main-nav" aria-label="Navigation principale">
        <Link href="/#projets">Projets</Link>
        <Link href="/#competences">Compétences</Link>
        <Link href="/#parcours">Parcours</Link>
        <Link href="/recruteur">Recruteur</Link>
      </nav>
      <Link className="header-contact" href="/#contact">Contact <ArrowUpRight size={14} /></Link>
    </header>
  );
}
