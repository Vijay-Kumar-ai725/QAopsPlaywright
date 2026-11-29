const { test, expect } = require('@playwright/test');

const POMManager = require('../pages/POMmanager');

test.describe('Movie Details Tests', () => {

    let pomManager;

    let loginPage;

    let movieDetailsPage;

    test.beforeEach(async ({ page }) => {

        pomManager = new POMManager(page);

        loginPage = pomManager.getLoginPage();

        movieDetailsPage =pomManager.getMovieDetailsPage();

        await loginPage.navigate();
 
        await loginPage.login('rahul','rahul@2021');

    });

    test('Verify Movie Details', async () => {

        await movieDetailsPage.clickMovie();

        await expect(movieDetailsPage.heading).toHaveText('Dune');

        await expect(movieDetailsPage.duration).toHaveText('2h 35m');

        await expect(movieDetailsPage.sensorRating).toHaveText('U/A');

        await expect( movieDetailsPage.releaseYear).toHaveText('2021');

        await expect(movieDetailsPage.playButton).toBeVisible();

        await expect(movieDetailsPage.genreHeading).toHaveText('Genres');

        await expect(movieDetailsPage.audioHeading).toHaveText('Audio Available');

        await expect( movieDetailsPage.ratingHeading).toHaveText('Rating Count');

    });

});