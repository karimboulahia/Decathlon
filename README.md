# Projet de Test E2E Decathlon (Playwright + Cucumber)

Ce projet implémente des tests "bout en bout" (E2E) robustes pour le site e-commerce [Decathlon.fr](https://www.decathlon.fr).
Il utilise **Playwright** comme moteur d'automatisation et **Cucumber (BDD)** pour la définition des scénarios, le tout structuré selon le **Page Object Model (POM)**.

## 🎯 Objectifs
- Valider le parcours critique : Recherche -> Liste -> Fiche Produit.
- Démontrer une architecture maintenable et professionnelle (POM).
- Gérer les contraintes réelles : Cookies, chargements dynamiques, pop-ups.

## 🧪 Scénarios de Test
Les scénarios (définis dans `tests/features/decathlon.feature`) couvrent :
1.  **Recherche** : Saisie d'un mot-clé et validation des résultats.
2.  **Tri** : Tri des résultats par prix croissant.
3.  **Navigation Produit** : Accès à la fiche détaillée du premier produit (gestion multi-onglets incluse).

## 🚀 Installation

```bash
# Installer les dépendances
npm install

# Installer les navigateurs Playwright
npx playwright install
```

## ▶️ Exécution

### Lancer les tests (Headful - Navigateur visible)
```bash
npm run bdd
```
Cela ouvrira Chromium et exécutera les scénarios un par un.

### Générer un rapport (HTML/JSON)
```bash
npm run bdd:report
```
Les rapports seront générés dans le dossier `reports/`.

## 🏗 Structure du Projet

```
tests/
├── features/           # Fichiers Gherkin (.feature)
│   └── decathlon.feature
├── pages/              # Page Objects (Logique métier)
│   ├── BasePage.ts     # Méthodes communes (cookies, goto)
│   ├── HomePage.ts     # Recherche
│   ├── ResultsPage.ts  # Liste produits, tri, navigation
│   └── ProductPage.ts  # Assertions fiche produit
├── steps/              # Step Definitions (Glue code)
│   ├── decathlon.steps.ts
│   └── hooks.ts        # Setup/Teardown (Browser lifecycle)
```

## ⚠️ Difficultés & Solutions Techniques

1.  **Gestion des Cookies (Didomi)** : 
    - Implémentation d'un "Quick-Fail" try/catch dans `BasePage` pour fermer la modale si elle apparaît, sans ralentir le test si elle est absente.
2.  **Stabilité de la Recherche** :
    - Utilisation de `waitForTimeout` et focus explicite pour éviter que la saisie ne soit interrompue par l'UI dynamique.
3.  **Navigation Produit Robuste** :
    - Le site ouvre parfois les produits dans un nouvel onglet, parfois non.
    - **Solution "Fail-Safe"** : Le test tente un clic standard. En cas d'échec (intercepté/hors viewport) ou de lenteur, il bascule automatiquement sur une navigation force (`page.goto`) vers l'URL du produit.

## 🛠 Commandes Utiles

- `npx playwright test` : Pour lancer les tests unitaires éventuels.
- `npx playwright codegen decathlon.fr` : Pour générer rapidement des sélecteurs.

---
*Projet réalisé pour démonstration technique d'automatisation avancée.*
