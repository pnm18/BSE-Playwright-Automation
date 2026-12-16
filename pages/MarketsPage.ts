import{Page, Locator} from '@playwright/test';
export class MarketsPage {
    readonly page: Page;
    readonly marketLink: Locator;
    readonly debtTable: Locator;

    constructor(page: Page) { 
        this.page = page;
        this.marketLink = page.locator('a[href="/markets"]:visible').first(); 
        this.debtTable = page.locator('table[ng-init*="fn_DebtWatch"]');
    }
    async openMarkets() {
        await this.marketLink.click();
    }
    async getSecurityNames( code: string) {
        const row= this.debtTable.locator('tbody tr').filter({ hasText: code }).first();
        const name = await row.locator('td').nth(1).innerText();
        return name.trim();
    }


}