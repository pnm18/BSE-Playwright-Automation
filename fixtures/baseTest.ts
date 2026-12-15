import {test as base} from '@playwright/test';
import { HomePage } from '../pages/HomePage';

type MyFixtures = {
    homePage: HomePage
};

export const test = base.extend<MyFixtures>({
    homePage: async ({ page }, use) => {
        const home = new HomePage(page);
        await home.open();
        await use(home);
    }
});

export { expect } from '@playwright/test';