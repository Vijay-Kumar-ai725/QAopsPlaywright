const { Given, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');
const AccountsPage = require('../../pages/AccountsPage');

Given('User logged into accounts application', async function () {
    this.loginPage = new LoginPage(this.page);
    this.accountsPage = new AccountsPage(this.page);

    await this.loginPage.navigate();
    await this.loginPage.login('rahul', 'rahul@2021');

    await this.page.waitForURL(
    url => new URL(url).pathname !== '/login',
    { timeout: 10000 }
);

    console.log("After Login URL:", this.page.url());
});


Then('Footer icons should be displayed', async function () {
    expect(await this.accountsPage.areIconsDisplayed()).toBeTruthy();
});
