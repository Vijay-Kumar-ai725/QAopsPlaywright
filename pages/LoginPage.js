class LoginPage {

    constructor(page) {

        this.page = page;

        this.logo = page.locator('.login-website-logo');

        this.loginHeading = page.locator('.sign-in-heading');

        this.userNameLabel =page.locator("//label[text()='USERNAME']");

        this.passwordLabel =page.locator("//label[text()='PASSWORD']");

        this.loginButton =page.locator('.login-button');

        this.errorMessage =page.locator('.error-message');

        this.usernameInput =page.locator('#usernameInput');

        this.passwordInput =page.locator('#passwordInput');
    }

    async navigate() {

        await this.page.goto('https://qamoviesapp.ccbp.tech');

    }

   async clickLoginButton() {
    await this.loginButton.click();
}

    async enterUsername(username) {

        await this.usernameInput.fill(username);

    }

    async enterPassword(password) {

        await this.passwordInput.fill(password);

    }

    async clickLogin() {
    await this.loginButton.click();
}

    async login(username,password){

        await this.enterUsername(username);

        await this.enterPassword(password);

        await this.clickLogin();

    }

    async getErrorMessage() {

        return await this.errorMessage.textContent();

    }
}

module.exports = LoginPage;