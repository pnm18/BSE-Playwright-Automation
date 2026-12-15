import{test, expect} from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import stocks from '../test-data/stocks.json';  


for (const stock of stocks.validStocks) {
test(`Searching ${stock} shows in the suggestion`, async ({page}) => {
    const home = new HomePage(page);
    await home.open();
    await home.searchStock(stock);
    await expect(home.suggestion (stock)).toBeVisible();
});
}

