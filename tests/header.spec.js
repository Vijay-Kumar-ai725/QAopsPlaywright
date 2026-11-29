const { test, expect } =require('@playwright/test');

const POMManager =require('../pages/POMmanager');

test.describe('Header Section Tests', () => {

    let pomManager;

    let loginPage;

    let headerPage;

    test.beforeEach(async ({ page }) => {

        pomManager =new POMManager(page);

        loginPage =pomManager.getLoginPage();

        headerPage =pomManager.getHeaderSectionPage();

        await loginPage.navigate();

        await loginPage.login('rahul','rahul@2021');

    });

    test('@smoke Verify Header Visibility', async () => {

        await expect(headerPage.moviesLogo).toBeVisible();

        await expect( headerPage.home).toBeVisible();

        await expect(headerPage.popular ).toBeVisible();

        await expect( headerPage.searchButton).toBeVisible();

        await expect( headerPage.avatar).toBeVisible();

    });

    test('@regression Verify Navigation', async () => {

        await headerPage.clickHome();

        await headerPage.clickPopular();

        await headerPage.clickSearchButton();

        await headerPage.clickProfile();

    });

});