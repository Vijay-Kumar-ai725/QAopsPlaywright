
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');
const MovieDetailsPage = require('../../pages/MovieDetailsPage');

Given('User logged into movie details application', async function () {
    this.loginPage = new LoginPage(this.page);
    this.movieDetailsPage = new MovieDetailsPage(this.page);

    await this.loginPage.navigate();
    await this.loginPage.login('rahul', 'rahul@2021');
});

When('User opens Dune movie details', async function () {
    await this.movieDetailsPage.clickMovie();
});

Then('Movie title should be Dune', async function () {
    expect(await this.movieDetailsPage.getMovieTitle()).toBe('Dune');
});

Then('Movie duration should be 2h 35m', async function () {
    expect(await this.movieDetailsPage.getDuration()).toBe('2h 35m');
});

Then('Movie rating should be U\\/A', async function () {
    await expect(this.movieDetailsPage.sensorRating).toHaveText('U/A');
});

Then('Movie release year should be 2021', async function () {
    expect(await this.movieDetailsPage.getReleaseYear()).toBe('2021');
});

Then('Movie details play button should be visible', async function () {
    expect(await this.movieDetailsPage.isPlayButtonVisible()).toBeTruthy();
});

Then('Genre heading should be displayed', async function () {
    await expect(this.movieDetailsPage.genreHeading).toHaveText('Genres');
});

Then('Audio heading should be displayed', async function () {
    await expect(this.movieDetailsPage.audioHeading).toHaveText('Audio Available');
});

Then('Rating heading should be displayed', async function () {
    await expect(this.movieDetailsPage.ratingHeading).toHaveText('Rating Count');
});


   