
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');
const HeaderSectionPage = require('../../pages/HeaderSectionPage');

Given('User logged into header application', async function () {
    this.loginPage = new LoginPage(this.page);
    this.headerPage = new HeaderSectionPage(this.page);

    await this.loginPage.navigate();
    await this.loginPage.login('rahul', 'rahul@2021');
});

Then('Movies logo should be visible', async function () {
    await expect(this.headerPage.moviesLogo).toBeVisible();
});

Then('Home menu should be visible', async function () {
    await expect(this.headerPage.home).toBeVisible();
});

Then('Popular menu should be visible', async function () {
    await expect(this.headerPage.popular).toBeVisible();
});

When('User clicks Home menu', async function () {
    await this.headerPage.clickHome();
});

When('User clicks Popular menu', async function () {
    await this.headerPage.clickPopular();
});

When('User clicks Search button', async function () {
    await this.headerPage.clickSearchButton();
});

When('User clicks Profile avatar', async function () {
    await this.headerPage.clickProfile();
});

Then('Header navigation should work successfully', async function () {
    await expect(this.headerPage.moviesLogo).toBeVisible();
});

Then('Search button should be visible', async function () {
    await expect(this.headerPage.searchButton).toBeVisible();
});

Then('Avatar should be visible', async function () {
    await expect(this.headerPage.avatar).toBeVisible();
});