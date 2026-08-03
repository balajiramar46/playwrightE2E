import { chromium } from '@playwright/test';

export async function crawlApplication(url: string) {

    const browser = await chromium.launch({
        headless: false
    });

    const page = await browser.newPage();

    await page.goto(url);

    // Login only if OrangeHRM login page is detected
    if (url.includes("orangehrmlive")) {

        await page.getByPlaceholder('Username').fill('Admin');
        await page.getByPlaceholder('Password').fill('admin123');
        await page.getByRole('button', { name: 'Login' }).click();

        await page.waitForURL('**/dashboard/**');
        await page.waitForSelector('.oxd-sidepanel');
    }

    const pageInfo = {

        title: await page.title(),

        url: page.url(),

        menus: await page.locator('.oxd-main-menu-item').allTextContents(),

        inputs: await page.locator('input').evaluateAll(nodes =>
            nodes.map(node => ({
                id: (node as HTMLInputElement).id,
                name: (node as HTMLInputElement).name,
                placeholder: (node as HTMLInputElement).placeholder,
                type: (node as HTMLInputElement).type
            }))
        ),

        buttons: await page.locator('button').allTextContents(),

        links: await page.locator('a').evaluateAll(nodes =>
            nodes.map(node => ({
                text: node.textContent?.trim(),
                href: (node as HTMLAnchorElement).href
            }))
        ),

        dropdowns: await page.locator('.oxd-select-text').allTextContents()

    };

    console.log(JSON.stringify(pageInfo, null, 2));

    await browser.close();

    return pageInfo;
}