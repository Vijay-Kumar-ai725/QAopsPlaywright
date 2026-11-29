
const { expect } = require('@playwright/test');

class MovieDetailsPage {

    constructor(page) {

        this.page = page;

        this.first = page.locator(".App > div").first();

        this.duneMovie = page.locator("img[alt='Dune']");

        this.heading = page.locator('.movie-title');

        this.duration = page.locator('.watch-time');

        this.sensorRating = page.locator('.sensor-rating');

        this.releaseYear = page.locator('.release-year');

        this.movieOverview = page.locator('.movie-overview');

        this.playButton = page.locator('.play-button');

        this.genreHeading = page.locator('.genres-heading');

        this.genres = page.locator('.genres-container p');

        this.audioHeading = page.locator('.audio-heading');

        this.audioLanguages = page.locator('.audio-container li');

        this.ratingHeading = page.locator('.rating-heading');

        this.ratingContainer = page.locator('.rating-category *');

        this.budgetContainer = page.locator('.budget-category *');
    }

    async clickMovie() {
        await this.duneMovie.waitFor({ state: 'visible' });
        await this.duneMovie.click();
    }

    async getMovieTitle() {
        await expect(this.heading).toBeVisible();
        return await this.heading.textContent();
    }

    async getDuration() {
        return await this.duration.textContent();
    }

    async getRating() {
        await expect(this.sensorRating).toBeVisible();
        return await this.sensorRating.textContent();
    }

    async getReleaseYear() {
        return await this.releaseYear.textContent();
    }

    async getOverview() {
        return await this.movieOverview.textContent();
    }

    async isPlayButtonVisible() {
        return await this.playButton.isVisible();
    }

    async getGenreHeading() {
        return await this.genreHeading.textContent();
    }

    async verifyGenres() {
        await expect(this.genres.nth(0)).toHaveText('Science Fiction');
        await expect(this.genres.nth(1)).toHaveText('Adventure');
    }

    async getAudioHeading() {
        return await this.audioHeading.textContent();
    }

    async verifyLanguages() {
        await expect(this.audioLanguages.nth(0)).toHaveText('Mandarin');
        await expect(this.audioLanguages.nth(1)).toHaveText('English');
    }

    async getRatingCount() {
        return await this.ratingHeading.textContent();
    }

    async verifyRatingContainer() {
        await expect(this.ratingContainer.nth(0)).toHaveText('Rating Count');
        await expect(this.ratingContainer.nth(1)).toHaveText('3720');
        await expect(this.ratingContainer.nth(2)).toHaveText('Rating Average');
        await expect(this.ratingContainer.nth(3)).toHaveText('8');
    }

    async verifyBudget() {
        await expect(this.budgetContainer.nth(0)).toHaveText('Budget');
        await expect(this.budgetContainer.nth(1)).toHaveText('16.5 Crores');
        await expect(this.budgetContainer.nth(2)).toHaveText('Release Date');
        await expect(this.budgetContainer.nth(3)).toHaveText('15th September 2021');
    }
}

module.exports = MovieDetailsPage;
