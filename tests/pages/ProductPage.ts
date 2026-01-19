import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async assertTitleVisible() {
        await expect(this.page.locator("h1").first()).toBeVisible({ timeout: 20000 });
    }

    async assertPriceOrBuyVisible() {
        // Accepter aussi "Ajouter au panier" comme preuve
        await expect(this.page.locator("text=/€|Ajouter/i").first()).toBeVisible();
    }
}
