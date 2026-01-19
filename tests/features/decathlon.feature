Feature: Recherche et consultation de produits sur Decathlon

  Scenario: Rechercher des chaussures
    Given je suis sur le site Decathlon
    When je recherche "chaussures"
    Then je vois une liste de produits

  Scenario: Trier les résultats par prix croissant
    Given je suis sur la page de résultats pour "chaussures"
    When je trie les produits par prix croissant
    Then les produits sont affichés par ordre de prix croissant

  Scenario: Ouvrir la fiche du premier produit
    Given je suis sur la page de résultats pour "chaussures"
    When j'ouvre la fiche du premier produit
    Then je vois le titre du produit
    And je vois une information de prix ou d'achat
