import{test, expect} from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('Searching reliance shows relaince inductries in the suggestion', async ({page}) => {
    const home = new HomePage(page);
    await home.open();
    await home.searchStock('Reliance');
    await expect(home.suggestion('Reliance Industries')).toBeVisible();
});

