import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async search(term: string) {
        const searchInput = this.page.getByRole('button', { name: 'Rechercher' }).first();
        const inputLocator = this.page.locator('input[type="search"]').first();

        // Ensure search bar is ready
        if ((await searchInput.isVisible()) && !(await inputLocator.isVisible())) {
            await searchInput.click().catch(() => { });
        }

        await expect(inputLocator).toBeVisible({ timeout: 10000 });
        await inputLocator.click(); // Focus first
        await inputLocator.fill(term);
        await this.page.waitForTimeout(500); // Small delay for UI to update

        // Try finding the submit button first, it's more reliable than Enter
        const submitButton = this.page.locator('button[type="submit"], button[aria-label="Rechercher"]').first();
        if (await submitButton.isVisible()) {
            await submitButton.click();
            // Note: We don't need complex navigation waits here because assertResultsVisible() follows immediately
            // and acts as the verification.
        } else {
            await inputLocator.press("Enter");
        }
    }
}
