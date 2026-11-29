class HeaderSectionPage {

    constructor(page) {

        this.page = page;

        this.moviesLogo =page.locator('.website-logo');

        this.home =page.locator("//li/a[text()='Home']");

        this.popular =page.locator("//a[text()='Popular']");

        this.searchButton =page.locator("button[data-testid='searchButton']");

        this.avatar =page.locator('.avatar-img');
    }

    async clickHome() {

        await this.home.click();

    }

    async clickPopular() {

        await this.popular.click();

    }

    async clickSearchButton() {

        await this.searchButton.click();

    }

    async clickProfile() {

        await this.avatar.click();

    }

    async isLogoVisible() {

        return await this.moviesLogo.isVisible();

    }

    async isHomeVisible() {

        return await this.home.isVisible();

    }

    async isPopularVisible() {

        return await this.popular.isVisible();

    }

    async isSearchVisible() {

        return await this.searchButton.isVisible();

    }

    async isAvatarVisible() {

        return await this.avatar.isVisible();

    }

}

module.exports = HeaderSectionPage;