const { test, expect } = require('@playwright/test');

const POMManager = require('../pages/POMmanager');

test.describe('Popular Page Tests', () => {

    let pomManager;

    let loginPage;

    let headerPage;

    let popularPage;

    test.beforeEach(async ({ page }) => {

        pomManager = new POMManager(page);

        loginPage = pomManager.getLoginPage();

        headerPage = pomManager.getHeaderSectionPage();

        popularPage =pomManager.getPopularPage();

        await loginPage.navigate();

        await loginPage.login('rahul','rahul@2021');

    });

    test('Verify Popular Movies Displayed',
        async () => {

            await headerPage.clickPopular();

            await expect(
                popularPage.movies.first()
            ).toBeVisible();

        });

});