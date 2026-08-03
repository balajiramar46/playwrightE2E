import { test } from '@playwright/test';
import { crawlApplication } from '../crawler/pageCrawler';

test('AI Application Discovery', async () => {

    const result = await crawlApplication(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    console.log(result);

});