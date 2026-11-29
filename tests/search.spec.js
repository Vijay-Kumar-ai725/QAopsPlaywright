const { test, expect } =
require('@playwright/test');

const POMManager =
require('../pages/POMmanager');

test.describe('Search Page Tests', () => {

    let pomManager;

    let loginPage;

    let headerPage;

    let searchPage;

    test.beforeEach(async ({ page }) => {

        pomManager = new POMManager(page);

        loginPage = pomManager.getLoginPage();

        headerPage = pomManager.getHeaderSectionPage();

        searchPage = pomManager.getSearchPage();

        await loginPage.navigate();

        await loginPage.login('rahul','rahul@2021');

    });

    test('Verify Search Results', async () => {

        await headerPage.clickSearchButton();

        await searchPage.searchMovie('TITANIC');

        await headerPage.clickSearchButton();

        await expect(searchPage.moviesList).toHaveCount(1);

        await searchPage.clearSearchBox();

        await searchPage.searchMovie('LUCA');

        await headerPage.clickSearchButton();

        await expect(
            searchPage.moviesList
        ).toHaveCount(1);

    });

    test('Verify Invalid Search', async () => {

        await headerPage.clickSearchButton();

        await searchPage.searchMovie('HIMBGH');

        await headerPage.clickSearchButton();

        await expect(
            searchPage.errorImage
        ).toBeVisible();

        await expect(
            searchPage.notFoundText
        ).toHaveText(
            'Your search for HIMBGH did not find any matches.'
        );

    });

});