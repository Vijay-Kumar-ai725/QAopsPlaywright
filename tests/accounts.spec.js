const { test, expect } =require('@playwright/test');

const POMManager =require('../pages/POMmanager');

test.describe('Accounts Page Tests', () => {

    let pomManager;

    let loginPage;

    let accountsPage;

    test.beforeEach(async ({ page }) => {

        pomManager =new POMManager(page);

        loginPage =pomManager.getLoginPage();

        accountsPage =pomManager.getAccountsPage();

        await loginPage.navigate();

        await loginPage.login('rahul','rahul@2021' );

    });

    test('Verify Footer Icons Count',
        async () => {

            await expect(accountsPage.icons).toHaveCount(4);

    });

});