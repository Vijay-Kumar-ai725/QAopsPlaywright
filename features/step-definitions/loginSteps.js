const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');

Given('User navigates to login page', async function () {
    this.loginPage = new LoginPage(this.page);
    await this.loginPage.navigate();
});

Then('Login logo should be visible', async function () {
    await expect(this.loginPage.logo).toBeVisible();
});

Then('Login heading should be displayed', async function () {
    await expect(this.loginPage.heading).toHaveText('Login');
});

When('User clicks login button', async function () {
    await this.loginPage.clickLogin();
});

Then('Invalid credentials error should be displayed', async function () {
    await expect(this.loginPage.errorMessage)
        .toHaveText('*Username or password is invalid');
});

When('User enters username {string}', async function (username) {
    await this.loginPage.enterUsername(username);
});

When('User enters password {string}', async function (password) {
    await this.loginPage.enterPassword(password);
});

Then('Login result should be {string}', async function (result) {
    if (result === 'success') {
        await expect(this.page).toHaveURL(/movies/);
    } else {
        await expect(this.loginPage.errorMessage)
            .toBeVisible();
    }
});
