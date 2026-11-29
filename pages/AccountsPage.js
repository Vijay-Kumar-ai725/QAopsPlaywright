class AccountsPage {
    constructor(page) {
        this.page = page;
        this.icons = page.locator(".footer-icons-container svg");
    }

    async areIconsDisplayed() {
        return await this.icons.count() === 4;
    }
}

module.exports = AccountsPage;