const LoginPage = require('./LoginPage');
const HomePage = require('./HomePage');
const HeaderSectionPage = require('./HeaderSectionPage');
const PopularPage = require('./PopularPage');
const MovieDetailsPage = require('./MovieDetailsPage');
const SearchPage = require('./SearchPage');
const AccountsPage = require('./AccountsPage');

class POMManager {

    constructor(page) {

        this.page = page;

        this.loginPage = new LoginPage(page);

        this.homePage = new HomePage(page);

        this.headerSectionPage = new HeaderSectionPage(page);

        this.popularPage = new PopularPage(page);

        this.movieDetailsPage = new MovieDetailsPage(page);

        this.searchPage = new SearchPage(page);

        this.accountsPage = new AccountsPage(page);

        
    }

    getLoginPage() {

        return this.loginPage;

    }

    getHomePage() {

        return this.homePage;

    }

    getHeaderSectionPage() {

        return this.headerSectionPage;

    }

    getPopularPage(){

    return this.popularPage;

}

getMovieDetailsPage(){

    return this.movieDetailsPage;

}

getSearchPage(){

    return this.searchPage;

}

getAccountsPage(){

    return this.accountsPage;

}




}

module.exports = POMManager;