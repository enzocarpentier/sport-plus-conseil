# Contexte du projet : Sport Plus Conseil

> Dernière mise à jour : 2026-12-20

## Objectif
Dossier universitaire d'analyse stratégique et de modèle d'affaires sur Sport Plus Conseil, organisation sportive de niveau 2, avec l'Open Capfinances (WTA 250) comme cas concret. Cadre : UE4 Stratégie des organisations sportives, M1 Management du sport, UFR STAPS de l'Université de Rouen Normandie. Remise le 23 décembre 2026 : dossier écrit noté 75 %, oral 25 %. Travail de groupe de 5 étudiants, noms sur la page de garde du dossier.

## Stack & dépendances
React 19, TypeScript 6, Vite 8, Tailwind 4, icônes `lucide-react`, commentaires par page avec `@supabase/supabase-js`. `puppeteer-core` sert seulement à sortir le PDF. Node 24 et npm 11 sur la machine. Aucun framework de test : le contrôle passe par `tsc`, `eslint` et le build.

## Structure clé
- `src/App.tsx` : liste des 30 pages (`DOSSIER_PAGES`), navigation par hash (`#dossier`, `#td1`), bouton Imprimer.
- `src/components/dossier/` : une page par composant TSX, de 1 à 30.
- `src/components/Td1EvaluationPage.tsx` : fiche TD 1, renvois vers les pages du dossier.
- `src/lib/supabase.ts` : lecture, abonnement et modération des commentaires.
- `supabase/schema.sql` : tables des sections et des commentaires, règles d'accès.
- `docs/consignes/` : plan imposé, évaluation, TD 1. `docs/fiches_synthese/` : données terrain, notions, lexique, bibliographie. `docs/cours/`, `docs/articles/`, `docs/etudes_de_cas/`, `docs/plans_strategiques/` : sources.
- Sorties : `Dossier_Strategique_Sport_Plus_Conseil_Master_STAPS.pdf` (838 Ko, 30 pages), le même en `.docx` (61 Ko), `Resume_Dossier_Sport_Plus_Conseil_Master_STAPS.pdf` (387 Ko), fiche d'oral `SYNTHESE_ORALE_VISIO.md`.

## Commandes
- `npm run dev` : site local. `npm run preview` : sert le build.
- `npm run lint` : eslint. `npm run build` : `tsc -b` puis `vite build`.
- `node generate_pdf.js` : refait le PDF du dossier, à lancer après un build, avec Chrome installé.

## Conventions
Le texte se modifie dans les composants TSX, puis le PDF se refait. Un commit par lot de travail, message court qui dit pourquoi. Un seul déploiement Vercel par session, et seulement pour du code. Comptes rendus avec code couleur : vert réglé et daté, jaune à trancher, orange urgent, rouge bloquant, gris non vérifié, jamais le mot « fait ». Français simple, phrases courtes, aucun tiret long, aucun séparateur décoratif, pas de tableau dans une réponse courte. On garde seulement ce que le professeur demande. Les personnes interrogées restent anonymes et les propos rapportés sont adoucis. Aucun secret ni donnée personnelle recopié dans un fichier, un commit ou une réponse. Les mails partent d'un brouillon, après accord clair. Chaque tour qui modifie un fichier ajoute de deux à quatre lignes datées dans le journal : la demande, les fichiers touchés, ce qui reste. Pas de tableau, pas de nom de personne.

## État actuel
Les 30 pages sont écrites, le PDF, le Word et le résumé sont dans le dépôt, et le site est en ligne sur https://sport-plus-conseil.vercel.app (projet Vercel `sport-plus-conseil`, branche `main`). Dépôt GitHub `enzocarpentier/sport-plus-conseil`, public. Branche `main` locale et `origin/main` au commit `59ec4a7` (fichier de contexte). L'oral s'appuie sur `SYNTHESE_ORALE_VISIO.md` et sur la fiche TD 1 de l'application. Le 20 décembre, le dossier a passé 10 audits consécutifs sans erreur : pagination recalée sur 30 pages, liens TD 1 et commentaires corrigés, Porter 2001 et Osterwalder ajoutés, bibliographie complétée, orthographe, typographie et formulations revues. Restent à trancher : le volume (30 pages pour 15 à 25 demandées), les tableaux et encadrés, l'effectif (15 ou près de 25 salariés), les bureaux (Paris et Lyon ou quatre villes), et la refonte du Word et du résumé après les corrections (le PDF a été refait le 20 décembre avec Porter 2001 et Osterwalder).

## Décisions & contraintes
- L'étude Sporsora de `docs/cours/` est gardée en version compressée, 27,2 Mo au lieu de 175,4 Mo (ghostscript, réglage `/ebook`, 113 pages avant et après). Elle reste hors du suivi Git avec une ligne dans `.git/info/exclude`, et non dans `.gitignore`. L'original non compressé est rangé dans `~/Documents/Sport Plus Conseil - original/`.
- Un fichier de plus de 100 Mo ne peut pas être poussé sur GitHub : toute source lourde se compresse ou reste hors du dépôt.
- L'étape « Push files » de Freebuff refuse un dépôt qui a déjà des commits. Le lien se fait par « Link project », avec un HEAD local égal à la tête distante et un arbre propre.
- Un push sur `main` déclenche un déploiement en production : pas de push sans demande.

## Journal des modifications

- 2026-12-20 : demande « revue du dossier par audits ». Fichiers touchés : `src/`, `SYNTHESE_ORALE_VISIO.md`, `docs/README.md`, `docs/fiches_synthese/`, `.docx` en A4. Corrigé : pagination 30 pages, liens TD 1 et commentaires, Porter 2001 et Osterwalder, références, orthographe, typographie, formulations, biblio complète. 10 audits consécutifs sans erreur, PDF refait (30 pages). Reste : refaire le Word et le résumé, et trancher volume, tableaux, effectif et bureaux.
- 2026-12-10 : demande « commite CONTEXT.md seul ». Fichier touché : `CONTEXT.md`, commit local `59ec4a7`, sans build et sans push.
- 2026-12-10 : étude Sporsora compressée de 175,4 Mo à 27,2 Mo, original rangé hors du dépôt, PDF exclu du suivi Git. Fichiers : `docs/cours/`, `.git/info/exclude`.
- 2026-12-10 : contexte aligné sur le gabarit, faits du dépôt vérifiés. Fichier : `CONTEXT.md`.
- 2026-12-08 : résumé du dossier et deux enregistrements de cours ajoutés au dépôt. Fichiers : `Resume_...pdf`, `docs/cours/*.m4a`.
- 2026-12-06 : bénévolat mis en avant comme force stratégique (SWOT, RBV, VRIO). Fichiers : `src/components/dossier/`.
- 2026-12-04 : repères Sporsora 5e édition, cas TV Sport Events, RSE et dépendance à Morin intégrés. Fichiers : `src/components/dossier/`.
- 2026-12-04 : dossier porté à 30 pages, vocabulaire simplifié, tirets longs retirés. Fichiers : `src/`, PDF.
