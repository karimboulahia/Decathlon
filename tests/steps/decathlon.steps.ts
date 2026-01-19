import { Given, When, Then } from "@cucumber/cucumber";
import { HomePage } from "../pages/HomePage";
import { ResultsPage } from "../pages/ResultsPage";
import { ProductPage } from "../pages/ProductPage";

const BASE_URL = "https://www.decathlon.fr";

Given("je suis sur le site Decathlon", async function () {
    const homePage = new HomePage(this.page);
    await homePage.goto(BASE_URL);
});

Given("je suis sur la page de résultats pour {string}", async function (motCle: string) {
    const homePage = new HomePage(this.page);
    await homePage.goto(BASE_URL);
    await homePage.search(motCle);
    const resultsPage = new ResultsPage(this.page);
    await resultsPage.assertResultsVisible();
});

When("je recherche {string}", async function (motCle: string) {
    const homePage = new HomePage(this.page);
    await homePage.search(motCle);
});

Then("je vois une liste de produits", async function () {
    const resultsPage = new ResultsPage(this.page);
    await resultsPage.assertResultsVisible();
});

When("je trie les produits par prix croissant", async function () {
    const resultsPage = new ResultsPage(this.page);
    await resultsPage.sortByPriceAsc();
});

Then("les produits sont affichés par ordre de prix croissant", async function () {
    const resultsPage = new ResultsPage(this.page);
    await resultsPage.verifySortByPriceAsc();
});

When("j'ouvre la fiche du premier produit", async function () {
    const resultsPage = new ResultsPage(this.page);
    // Note: openFirstProduct may return a new page if a new tab was opened
    const newPage = await resultsPage.openFirstProduct(this.context);
    if (newPage) {
        this.page = newPage;
    }
});

Then("je vois le titre du produit", async function () {
    const productPage = new ProductPage(this.page);
    await productPage.assertTitleVisible();
});

Then("je vois une information de prix ou d'achat", async function () {
    const productPage = new ProductPage(this.page);
    await productPage.assertPriceOrBuyVisible();
});
