import { Page } from "@playwright/test";

export class BasePage {
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async goto(url: string) {
        await this.page.goto(url, { waitUntil: "domcontentloaded" });
        await this.handleCookiesIfPresent();
    }

    async handleCookiesIfPresent() {
        try {
            const acceptButton = this.page.locator("#didomi-notice-agree-button");
            // On essaie de cliquer si le bouton apparaît sous 5 secondes
            await acceptButton.click({ timeout: 5000 });
        } catch (error) {
            // Si le bouton n'est pas trouvé ou clickable, on ignore (pas de bandeau ou déjà accepté)
        }
    }

    async wait(ms: number) {
        await this.page.waitForTimeout(ms);
    }
}
