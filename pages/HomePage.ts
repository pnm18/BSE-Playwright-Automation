import { Page, Locator }  from '@playwright/test';
    export class HomePage {
        readonly page: Page;
        readonly searchBox: Locator;

        constructor(page: Page) {
            this.page = page;
            this.searchBox = page.getByPlaceholder('Enter Security Name');
        }
async open() {
    await this.page.goto('/');
}
async searchStock (name : string ){
   await this.searchBox.click();
    await this.searchBox.fill(name);
}
suggestion(name : string){ 
   return this.page.locator('a.smartsearch-list-container__link').filter({ hasText: name }).first();
}
    }