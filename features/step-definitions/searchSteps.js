
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');
const HeaderSectionPage = require('../../pages/HeaderSectionPage');
const SearchPage = require('../../pages/SearchPage');

Given('User logged into search application', async function () {
    this.loginPage = new LoginPage(this.page);
    this.headerPage = new HeaderSectionPage(this.page);
    this.searchPage = new SearchPage(this.page);

    await this.loginPage.navigate();
    await this.loginPage.login('rahul', 'rahul@2021');
});

When('User opens search page', async function () {
    await this.headerPage.clickSearchButton();
});

When('User searches for {string}', async function (movieName) {
    await this.searchPage.searchMovie(movieName);
});

Then('One movie result should be displayed', async function () {
    await expect.poll(async () => await this.searchPage.getMoviesCount(),{ timeout: 10000 }).toBe(1);
});

When('User clears search box', async function () {
    await this.searchPage.clearSearchBox();
});

Then('Search error image should be displayed', async function () {
    expect(await this.searchPage.isErrorImageDisplayed()).toBeTruthy();
});

Then('Search error message should be displayed', async function () {
    await expect(this.searchPage.notFoundText)
        .toHaveText('Your search for HIMBGH did not find any matches.');
});
