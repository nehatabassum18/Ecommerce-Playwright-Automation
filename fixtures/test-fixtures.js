const { test: base, expect } = require('@playwright/test');
const { RegisterPage } = require('../pages/RegisterPage');
const { HomePage} =require('../pages/HomePage');
const { ContactPage } = require('../pages/ContactPage');
const { LoginPage } = require('../pages/LoginPage');

const test = base.extend({

    registerPage: async ({ page }, use) => {

        const registerPage = new RegisterPage(page);

        await use(registerPage);
    },

    homePage: async ({ page },use) => {

        const homePage = new HomePage(page);

        await use(homePage);
    },

    contactPage: async ({ page },use) => {

        const contactPage = new ContactPage(page);

        await use(contactPage);
    },

    loginPage: async ({ page },use) => {

        const loginPage = new LoginPage(page);

        await use(loginPage);
    }



});

module.exports = {
    test,
    expect
};