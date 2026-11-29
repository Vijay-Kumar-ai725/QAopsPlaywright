class PopularPage {

    constructor(page) {

        this.page = page;

        this.movies = page.locator('.search-movies-container li');

    }

    async isMoviesDisplayed() {

        await this.movies.first().waitFor();

        return await this.movies.first().isVisible();

    }

}

module.exports = PopularPage;