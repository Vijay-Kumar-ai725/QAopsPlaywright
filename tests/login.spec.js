const { test, expect } = require('@playwright/test');

const POMManager = require('../pages/POMmanager');

test.describe('Login Tests', () => {

    let pomManager;

    let loginPage;

    test.beforeEach(async ({ page }) => {

        pomManager =new POMManager(page);

        loginPage =pomManager.getLoginPage();

        await loginPage.navigate();

    });

    test('@smoke Login UI', async () => {

        await expect(loginPage.logo).toBeVisible();

        await expect(loginPage.loginHeading).toHaveText('Login');

    });

    test(' @regression Empty Login', async () => {

        await loginPage.clickLoginButton();

        await expect(loginPage.errorMessage).toHaveText( '*Username or password is invalid');

    });

});