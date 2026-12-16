import{test, expect} from '@playwright/test';
import { MarketsPage } from '../pages/MarketsPage';
import{HomePage} from '../pages/HomePage';
import  debt  from '../test-data/debt.json';


test('Markets link opens from home page', async ({page}) => {
    const home = new HomePage(page);
    const markets = new MarketsPage(page);
    await home.open();
    await markets.openMarkets();
    await expect(page).toHaveURL(/markets/);
});

for (const item of debt.debtSecurities) {
    test (`debt row check ${item.code}`, async ({page}) => {
        const home = new HomePage(page);
        const markets = new MarketsPage(page);
        await home.open();
        await markets.openMarkets();
        const name = await markets.getSecurityNames(item.code);
        expect(name).toBe(item.name);
    });
}

