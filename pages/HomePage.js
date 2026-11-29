class HomePage {

    constructor(page) {

        this.page = page;

        this.trending =page.locator("//h1[text()='Trending Now']");

        this.originals =page.locator("//h1[text()='Originals']");

        this.playButton =page.locator('.home-movie-play-button');

        this.movies =page.locator('.slick-list');

        this.contact =page.locator("//p[text()='Contact Us']");
    }

    async getTrendingText() {

        return await this.trending.textContent();

    }

    async getOriginalText() {

        return await this.originals.textContent();

    }

    async isPlayButtonVisible() {

        return await this.playButton.isVisible();

    }

    async getContactText() {

        return await this.contact.textContent();

    }
}

module.exports = HomePage;