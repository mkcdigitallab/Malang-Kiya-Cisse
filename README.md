# Malang Kiya Cissé — Portfolio holographique

Portfolio personnel construit avec Next.js App Router, React, TypeScript strict, Tailwind CSS, Three.js / React Three Fiber et Motion.

## Démarrer en local

Prérequis : Node.js 22.12+ et npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Ouvre ensuite http://localhost:3000.

## Vérifications

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

## Formulaire de contact

Le formulaire utilise la route serveur `POST /api/contact`, Zod, un champ honeypot et une limite de cinq tentatives par fenêtre de quinze minutes et par IP.

Pour activer l’envoi, renseigne dans `.env.local` :

```env
RESEND_API_KEY=À_COMPLÉTER
CONTACT_TO_EMAIL=À_COMPLÉTER
CONTACT_FROM_EMAIL=À_COMPLÉTER
```

Crée une clé sur Resend et vérifie le domaine expéditeur avant utilisation. Sans ces variables, le formulaire renvoie un message explicite et l’adresse email directe reste disponible. Aucun secret ne doit être commité.

## Personnalisation du contenu

Les projets, leurs technologies et les groupes de compétences sont centralisés dans `data/portfolio.ts`. Les champs non confirmés sont marqués `À COMPLÉTER` : rôle exact sur chaque projet, résultats, démos, dates, CV PDF et profil LinkedIn.

Les technologies sont séparées entre celles utilisées dans les projets et celles en cours d’exploration. Aucun niveau de maîtrise chiffré n’est affiché.

## Architecture

- `app/page.tsx` : accueil et sections projets, compétences, parcours et contact.
- `app/projets/[slug]/page.tsx` : fiches détaillées et rayon X UI / API / données.
- `app/recruteur/page.tsx` : vue simplifiée sans scène 3D.
- `app/api/contact/route.ts` : endpoint de contact.
- `components/HoloCore.tsx` : noyau 3D avec Fresnel et lignes de balayage.
- `data/portfolio.ts` : contenu éditorial centralisé.

## Accessibilité et performances

Le site prévoit un fallback CSS lorsque WebGL est indisponible, respecte `prefers-reduced-motion`, conserve une navigation clavier visible et adapte sa mise en page dès 360 px. Les effets restent décoratifs : les contenus sont accessibles en HTML sans WebGL.

Le score Lighthouse ≥ 90 doit être mesuré sur une version de production avec les polices et le service email configurés ; il n’est pas annoncé comme acquis sans mesure.

## Déploiement

Aucun déploiement n’est lancé par ce dépôt ou par cette tâche. Configurer et valider séparément l’hébergement avant toute mise en ligne.
