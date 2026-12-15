import {test, expect} from '../fixtures/baseTest';
import stocks from '../test-data/stocks.json';

for (const stock of stocks.validStocks) {
    test(`Searching ${stock} shows in the suggestion`, async ({homePage}) => {
        await homePage.searchStock(stock);
        await expect(homePage.suggestion(stock)).toBeVisible();
    });
}
    