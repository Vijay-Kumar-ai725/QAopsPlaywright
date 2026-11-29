const { test, expect } = require('@playwright/test');

const POMManager = require('../pages/POMmanager');

test.describe('Home Tests', () => {

    let pomManager;

    let loginPage;

    let homePage;

    test.beforeEach(async ({ page }) => {

        pomManager =new POMManager(page);

        loginPage =pomManager.getLoginPage();

        homePage =pomManager.getHomePage();

        await loginPage.navigate();

        await loginPage.login('rahul','rahul@2021');

    });

    test('@smoke Home Heading Test', async () => {

        await expect(homePage.trending).toHaveText('Trending Now');

        await expect(homePage.originals).toHaveText('Originals' );

    });

    test('@regression Play Button Test', async () => {

        await expect(homePage.playButton).toBeVisible();

    });

    test('@regression Contact Us Test', async () => {

        await expect(homePage.contact).toHaveText('Contact Us');

    });

});