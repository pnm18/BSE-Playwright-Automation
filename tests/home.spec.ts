import {test, expect} from '@playwright/test';
test ('BSE homepage loads with correct title', async ({page}) => {
await page.goto('https://www.bseindia.com');
await expect(page).toHaveTitle(/BSE/);
});