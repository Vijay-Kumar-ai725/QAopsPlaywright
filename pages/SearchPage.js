class SearchPage {

    constructor(page) {

        this.page = page;

        this.searchInput = page.locator("//div[@class='search-container']//input");

        this.moviesList = page.locator("//ul[@class='search-movies-container']//li");

        this.errorImage = page.locator('.not-found-search-container');

        this.notFoundText = page.locator('.not-found-search-paragraph');

        this.searchBox = page.locator('#search');

        this.searchButton = page.locator('[data-testid="searchButton"]');

    }

    
  async searchMovie(movieName) {
    await this.searchInput.fill(movieName);
    await this.searchButton.click();
}

   async getMoviesCount() {
    return await this.moviesList.count();
}

    async isErrorImageDisplayed() {
    await this.errorImage.waitFor({ state: 'visible', timeout: 10000 });
    return await this.errorImage.isVisible();
}
    async getErrorText() {

        return await this.notFoundText.textContent();

    }

    async clearSearchBox() {

        await this.searchBox.clear();

    }

}

module.exports = SearchPage;