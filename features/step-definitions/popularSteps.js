const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');
const HeaderSectionPage = require('../../pages/HeaderSectionPage');
const PopularPage = require('../../pages/PopularPage');

Given('User logged into popular application', async function () {
    this.loginPage = new LoginPage(this.page);
    this.headerPage = new HeaderSectionPage(this.page);
    this.popularPage = new PopularPage(this.page);

    await this.loginPage.navigate();
    await this.loginPage.login('rahul', 'rahul@2021');
});

When('User opens popular page', async function () {
    await this.headerPage.clickPopular();
});

Then('Popular movies should be displayed', async function () {
    await expect(this.popularPage.movies.first()).toBeVisible();
});


