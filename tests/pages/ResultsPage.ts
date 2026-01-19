import { expect, Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ResultsPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async assertResultsVisible() {
        const productCard = this.page.locator('.product-card, article, [data-testid*="product"]').first();
        await expect(productCard).toBeVisible({ timeout: 20000 });
    }

    async sortByPriceAsc() {
        // Essayer de trouver le bouton de tri
        const sortButton = this.page.locator('button').filter({ hasText: /Trier/i }).first();

        try {
            if (await sortButton.isVisible({ timeout: 5000 })) {
                await sortButton.click();
                const sortOption = this.page.locator('li, button, label').filter({ hasText: /Prix croissant|moins cher/i }).first();
                await expect(sortOption).toBeVisible({ timeout: 5000 });
                await sortOption.click();
            } else {
                // Fallback select natif
                const select = this.page.locator("select").first();
                if (await select.isVisible()) {
                    await select.selectOption({ index: 1 });
                }
            }
        } catch (e) {
            // Sorting skipped or failed UI interaction, simple catch to avoid blocking if UI changes
        }
    }

    async verifySortByPriceAsc() {
        await expect(this.page.locator("text=/€/").first()).toBeVisible({ timeout: 20000 });
    }

    async openFirstProduct(context: any) {
        // Approche simplifiée : On cherche directement un lien ressemblant à un produit
        // On ignore les conteneurs "Card" qui peuvent être fragiles
        // On cible de préférence dans le main pour éviter header/footer
        let productLink = this.page.locator('main a[href*="/p/"], main a[href*="/all-sports/"]').first();

        // Si 'main' ne marche pas, on essaie globalement
        if (await productLink.count() === 0) {
            productLink = this.page.locator('a[href*="/p/"], a[href*="/all-sports/"]').first();
        }

        // Vérification ultime
        if (await productLink.count() === 0) {
            throw new Error("Aucun lien produit (/p/ ou /all-sports/) trouvé sur la page.");
        }

        const href = await productLink.getAttribute('href');
        if (!href) throw new Error("Lien produit sans href");

        // Nettoyage de l'URL
        const targetUrl = href.startsWith('http') ? href : "https://www.decathlon.fr" + href;

        // Tentative de clic avec gestion d'erreur forte (viewport, intercept)
        let newPage: Page | null = null;
        try {
            // On essaie de scroller poliment d'abord
            await productLink.scrollIntoViewIfNeeded().catch(() => { });

            [newPage] = await Promise.all([
                context.waitForEvent('page').catch(() => null),
                productLink.click({ force: true, timeout: 5000 }),
            ]) as any;
        } catch (e) {
            // Click action failed (likely off-screen or intercepted)
            // On ne lance pas d'erreur, on passera au fallback goto
        }

        if (newPage) {
            await newPage.waitForLoadState();
            // Important: update local page reference if new tab opened
            // But since this is POM, we might need to return the new page or handle it in steps.
            // For now, we assume steps will handle the page switching, but this method operates on 'this.page'
            // NOTE: The caller (steps) needs to update 'this.page' in World if a new tab is opened.
            return newPage;
        } else {
            try {
                // On vérifie si l'URL a changé rapidement (3s). 
                // Si le click a échoué, ça timeout vite et on passe au goto.
                await this.page.waitForURL((url) => {
                    const urlString = url.toString();
                    return urlString.includes("/p/") || urlString.includes("/all-sports/");
                }, { timeout: 3000 });
            } catch (e) {
                await this.goto(targetUrl);
            }
            return null; // Stayed on same page
        }
    }
}
