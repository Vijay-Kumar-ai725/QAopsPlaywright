
const { Given, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');
const HomePage = require('../../pages/HomePage');

Given('User logged into home application', async function () {
    this.loginPage = new LoginPage(this.page);
    this.homePage = new HomePage(this.page);

    await this.loginPage.navigate();
    await this.loginPage.login('rahul', 'rahul@2021');
});

Then('Trending heading should be displayed', async function () {
    await expect(this.homePage.trending).toHaveText('Trending Now');
});

Then('Originals heading should be displayed', async function () {
    await expect(this.homePage.originals).toHaveText('Originals');
});

Then('Home play button should be visible', async function () {
    await expect(this.homePage.playButton).toBeVisible();
});

Then('Contact Us text should be displayed', async function () {
    await expect(this.homePage.contact).toHaveText('Contact Us');
});
