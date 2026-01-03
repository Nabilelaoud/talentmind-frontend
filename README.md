# TalentMind – Test Technique Frontend

Ce projet a été réalisé dans le cadre du processus de recrutement pour le poste de Stagiaire PFE – Développeur Frontend React / Next.js chez TalentMind.

L’objectif principal est de proposer un site vitrine simple, clair et fonctionnel, tout en respectant les bonnes pratiques de développement avec Next.js (App Router).

---

## Objectif du test

Le test a pour but d’évaluer la capacité à :

- Concevoir une interface utilisateur moderne et professionnelle
- Structurer un projet frontend de manière claire et maintenable
- Utiliser Next.js avec App Router
- Mettre en place une gestion d’état globale
- Gérer les appels API et le caching des données côté frontend

---

## Stack technique utilisée

- Next.js 16 (App Router)
- React
- TypeScript
- Tailwind CSS
- Context API pour la gestion d’état globale
- SWR pour le data fetching et le caching
- API Routes Next.js

---

## Pages réalisées

### Page d’accueil (/)

- Section Hero avec titre, description et boutons d’action
- Section “À propos de TalentMind”
- Section “Nos piliers” :
  - Conseil RH
  - TalentMind Hub
  - Accompagnement des filiales au Maroc
- Données chargées via SWR avec système de cache et revalidation manuelle

### Page Solutions (/solutions)

- Présentation des différentes solutions proposées par TalentMind :
  - Stratégies de gestion du capital humain
  - TalentMind Hub (CVthèque, matching IA, dashboards)
  - Accompagnement des filiales au Maroc
- Chargement des données via SWR avec bouton de rafraîchissement

### Page Contact (/contact)

- Formulaire de contact avec les champs suivants :
  - Nom
  - Entreprise
  - Email
  - Téléphone
  - Type de besoin
  - Message
- Validation côté frontend
- Gestion des états (chargement, succès, erreur)
- Notifications globales (toast)
- Envoi des données via une route API Next.js

---

## SEO (Bonus)

- Définition des balises title et meta description pour chaque page
- Séparation entre Server Components et Client Components conformément aux bonnes pratiques de Next.js App Router

---

## Gestion de l’état global

La gestion de l’état global est mise en place à l’aide de Context API pour :

- Le statut du formulaire de contact
- Les notifications globales (toast)
- La préparation à une gestion future du menu mobile

---

## API

### Endpoint disponible

POST /api/contact

Cette route permet de :

- Recevoir les données du formulaire de contact
- Effectuer une validation basique côté serveur
- Simuler une réponse de succès ou d’erreur
- Retourner une réponse JSON

---

## Structure du projet (simplifiée)

app/
- page.tsx (Accueil – Server Component)
- home/HomeClient.tsx (Accueil – Client Component)
- solutions/page.tsx (SEO)
- solutions/SolutionsClient.tsx (UI et logique)
- contact/page.tsx (SEO)
- contact/ContactForm.tsx (Formulaire)
- api/contact/route.ts

components/
context/
services/

---

## Lancer le projet en local

Installer les dépendances :

npm install

Lancer le serveur de développement :

npm run dev

Puis ouvrir dans le navigateur :

http://localhost:3000

---

## Auteur

Nabil EL AOUD  
Développeur Frontend  
React / Next.js

---

## Remarque finale

Ce projet a été réalisé dans le respect des consignes du test technique et met l’accent sur la clarté du code, la structure du projet et l’utilisation des bonnes pratiques avec Next.js.
