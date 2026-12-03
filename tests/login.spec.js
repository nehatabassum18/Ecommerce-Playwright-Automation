const { test, expect } = require('../fixtures/test-fixtures');
const { loginData } = require('../test-data/loginData');

test.describe('Login Page Tests', () => {

    // Open Contact Page before each test
    test.beforeEach(async ({ loginPage }) => {

        await loginPage.goto();

    });

    // -------------------------
    // ------Page Title---------
    // -------------------------

    test('Verify Login Page Title', async ({ loginPage }) => {

        await loginPage.verifyLoginPageTitle();

    });

    // -------------------------
    // ------Page Heading-------
    // -------------------------    

    test('Verify Login Page Heading', async ({ loginPage }) => {

        await loginPage.verifyLoginPageHeading();

    });

    // --------------------------------
    // -----Login Form Validation----
    // --------------------------------

    // ----Verify Login Form is Visible---

    test('Verify Login Form is Visible', async ({ loginPage }) => {

        await loginPage.verifyLoginFormIsVisible();

    });

    // ----Verify Login Form Labels are Visible---
    // ----------------------------------------------

    test('Verify Login Form Labels are Visible', async ({ loginPage }) => {

        await loginPage.verifyLoginFormLabelsAreVisible();

    });

    // Verify SignIn with Google Button
    // --------------------------------------

    test('Verify SignIn with Google Button', async ({ loginPage }) => {

        await loginPage.verifySignInWithGoogleButton();

    });

    // verify Navigating to Google Account

    test('Verify Navigation to Google Account', async ({ loginPage }) => {

        await loginPage.verifyNavigationToGoogleAccount();

    });

    // verify Alternative Login Seperation
    // ------------------------------------

    test('Verify Alternative Login Seperation', async ({ loginPage }) => {

        await loginPage.verifyAlternativeLoginSeperation();

    });

    // ---EmailField Validation---
    // ------------------------------

    // Verify EmailField is Visible and Attributes

    test('Verify EmailField is Visible and Attributes', async ({ loginPage }) => {

        await loginPage.verifyEmailFieldIsVisibleAndAttributes();

    });

    // -- EmailField Accept Valid Email ---

    test('Verify Email Field accepts valid Email', async ({ loginPage }) => {

        await loginPage.enterEmail(loginData.validUser.email);

        await expect(loginPage.emailInput).toHaveValue(loginData.validUser.email);

    });

    // ---PasswordField Validation---
    // ------------------------------

    // Verify PasswordField is Visible and Attributes

    test('Verify PasswordField is Visible and Attributes', async ({ loginPage }) => {

        await loginPage.verifyPasswordFieldIsVisibleAndAttributes();

    });

    // -- PasswordField Accept Valid Password ---

    test('Verify Password Field accepts valid Password', async ({ loginPage }) => {

        await loginPage.enterPassword(loginData.validUser.password);

        await expect(loginPage.passwordInput).toHaveValue(loginData.validUser.password);

    });

    // Verify PasswordToggle Button
    // ------------------------------

    // Verify PasswordToggle Button is Visible

    test('Verify PasswordToggle Button is Visible', async ({ loginPage }) => {

        await loginPage.verifyPasswordToggleButtonIsVisible();

    });

    // ---Login Button Validation---
    // ----------------------------------

    // Verify LoginButton is Visible and Attributes

    test('Verify LoginButton is Visible and Attributes', async ({ loginPage }) => {

        await loginPage.verifyLoginButtonIsVisibleAndAttributes();

    });

    //---- Register Link Validation---
    // --------------------------------

    // Verify Register Link is visible and Attributes

    test('Verify Register Link is visible and Attributes', async ({ loginPage }) => {

        await loginPage.verifyRegisterLinkIsVisible();

    });

    // Verify Register Link Navigation 

    test('Verify Register Link Navigation', async ({ loginPage }) => {

        await loginPage.clickRegisterLink();

        await loginPage.verifyRegisterPageNavigation();

    });

    //---- Forgot Password Link Validation---
    // --------------------------------------

    // Verify Forgot Password Link is visible and Attributes

    test('Verify Forgot Password Link is visible and Attributes', async ({ loginPage }) => {

        await loginPage.verifyForgotPasswordLinkIsVisible();

    });

    // Verify Forgot Password Link Navigation

    test('Verify Forgot Password Link Navigation', async ({ loginPage }) => {

        await loginPage.clickForgotPasswordLink();

        await loginPage.verifyForgotPasswordPageNavigation();

    });



    












});