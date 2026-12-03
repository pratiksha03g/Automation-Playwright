import { Locator, Page } from '@playwright/test';

export class BasePage {
    protected readonly page: Page;
    protected readonly el: {
        click(locator: Locator): Promise<void>;
        fill(locator: Locator, value: string): Promise<void>;
        waitForHidden(locator: Locator): Promise<void>;
        getAllTexts(locator: Locator): Promise<string[]>;
    };
    protected readonly log: { info(message: string): void };

    constructor(page: Page, pageName: string) {
        this.page = page;
        this.el = {
            click: (locator) => locator.click(),
            fill: (locator, value) => locator.fill(value),
            waitForHidden: (locator) => locator.waitFor({ state: 'hidden' }),
            getAllTexts: (locator) => locator.allTextContents(),
        };
        this.log = {
            info: (message) => console.info(`[${pageName}] ${message}`),
        };
    }

    protected async goto(path: string): Promise<void> {
        await this.page.goto(path);
    }
}
