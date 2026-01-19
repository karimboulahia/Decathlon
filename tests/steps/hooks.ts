import { Before, After, setDefaultTimeout, World } from "@cucumber/cucumber";
import { chromium, Browser, BrowserContext, Page } from "@playwright/test";

setDefaultTimeout(60_000);

declare module "@cucumber/cucumber" {
    interface World {
        page: Page;
        context: BrowserContext;
        browser: Browser;
    }
}

Before(async function (this: World) {
    this.browser = await chromium.launch({ headless: false });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
});

After(async function (this: World) {
    await this.page?.close().catch(() => { });
    await this.context?.close().catch(() => { });
    await this.browser?.close().catch(() => { });
});
