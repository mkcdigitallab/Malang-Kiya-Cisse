# Malang Kiya Cissé — Portfolio

- **Portfolio en ligne :** https://malang-kiya-cisse-portfolio-live.onrender.com
- **Organisation GitHub :** https://github.com/mkcdigitallab
- **Présentation GitHub :** https://github.com/mkcdigitallab/mkcdigitallab

Portfolio personnel interactif construit avec Next.js App Router, React, TypeScript, Tailwind CSS, Three.js / React Three Fiber et Motion.

Le site présente mon parcours en développement web et mobile, mes technologies et une sélection de projets. Son identité visuelle associe une scène 3D interactive et un clavier HTML/CSS frontal dédié à la section Technologies. L’interface est disponible en français et en anglais.

## Développement local

Prérequis : Node.js 22.12+ et npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Ouvre http://localhost:3000.

## Vérifications

```bash
npm run lint
npm run build
npm start
```

## Fonctionnalités

- Scène 3D interactive avec clavier mécanique et mise en valeur des technologies selon la section consultée.
- Ambiances saisonnières mémorisées dans le navigateur.
- Interface française / anglaise.
- Navigation fluide, progression de lecture et animations de révélation.
- Présentation des projets avec fiches détaillées.
- Vue « Mode recruteur » accessible depuis l’accueil.
- Formulaire de contact avec validation serveur, honeypot et limitation des tentatives.
- Mise en page adaptée aux écrans mobiles et prise en compte de la préférence de réduction des animations.

## Structure

- `app/page.tsx` : page d’accueil et sections du portfolio.
- `app/projets/[slug]/page.tsx` : fiches détaillées des projets.
- `app/recruteur/page.tsx` : présentation synthétique du profil.
- `app/api/contact/route.ts` : endpoint serveur du formulaire.
- `components/FrozenKeyboard.tsx` : scène 3D interactive.
- `components/FrozenBackground.tsx` : fond animé.
- `data/portfolio.ts` : contenu des fiches projets.
- `lib/skills.ts` : technologies représentées sur le clavier 3D.

## Formulaire de contact

Pour activer l’envoi des messages, renseigne dans `.env.local` :

```env
RESEND_API_KEY=À_COMPLÉTER
CONTACT_TO_EMAIL=À_COMPLÉTER
CONTACT_FROM_EMAIL=À_COMPLÉTER
```

Configure une clé Resend et vérifie le domaine expéditeur avant utilisation. Ne committe jamais de secret. Sans ces variables, l’adresse email directe reste disponible.

## Déploiement

Le portfolio est déployé sur Render :

https://malang-kiya-cisse-portfolio-live.onrender.com

Le déploiement est déclenché depuis la branche `main`. Vérifier les journaux Render après chaque mise à jour.

## Crédits

Le projet reprend et adapte des éléments du dépôt [Txemalon/3d-portfolio](https://github.com/Txemalon/3d-portfolio). Voir `CREDITS.md` et `LICENSE` pour les informations de licence et d’attribution.
