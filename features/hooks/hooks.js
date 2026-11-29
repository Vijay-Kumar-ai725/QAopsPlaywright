
const { Before, After, setDefaultTimeout } = require('@cucumber/cucumber');

setDefaultTimeout(30000);
const { chromium } = require('playwright');

Before(async function () {

    this.browser = await chromium.launch({ headless: false });

    this.context = await this.browser.newContext();

    this.page = await this.context.newPage();

});

After(async function () {

    await this.browser.close();

});
