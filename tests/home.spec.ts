import {test, expect} from '@playwright/test';
import { HomePage } from '../pages/HomePage';
test ('BSE homepage loads with correct title', async ({page}) => {
const home = new HomePage(page);
await home.open();
await expect(page).toHaveTitle(/BSE/);
});