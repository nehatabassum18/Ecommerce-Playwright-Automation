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

    // ---------------------------
    //  Error Message Required Validation 
    //  ------------------------------

    // 1. Empty Email Field Error Message Validation

    test('Verify Email Field Error Message Validation', async ({ loginPage }) => {

        await loginPage.fillLoginFormAndSubmit(

            loginData.emptyEmail.email,
            loginData.emptyEmail.password
        );

        await loginPage.verifyEmailFieldErrorMessage(
            loginData.emptyEmail.expectedEmailError
        );

    });

    // 2.Invalid Email Field Error Message Validation

    test('Verify Invalid Email Field Error Message Validation', async ({ loginPage }) => {

        await loginPage.fillLoginFormAndSubmit(

            loginData.invalidEmail.email,
            loginData.invalidEmail.password
        );

        await loginPage.verifyEmailFieldErrorMessage(
            loginData.invalidEmail.expectedErrorMessage
        );

    });

    // 3. EmptyPassword Field Error Message Validation

    test('Verify Password Field Error Message Validation', async ({ loginPage }) => {

        await loginPage.fillLoginFormAndSubmit(
            loginData.emptyPassword.email,
            loginData.emptyPassword.password
        );
        await loginPage.verifyPasswordErrorMessage(
            loginData.emptyPassword.expectedPasswordError
        );

    });

    // 4.Invalid Password Field Error Message Validation

    test('Verify Invalid Password Field Error Message Validation', async ({ loginPage }) => {

        await loginPage.fillLoginFormAndSubmit(
            loginData.invalidPassword.email,
            loginData.invalidPassword.password
        );
        await loginPage.verifyLoginErrorMessage(
            loginData.invalidPassword.expectedErrorMessage
        );

    });

    // 5. Empty Form Error Message Validation

    test('Verify Empty Form Error Message Validation', async ({ loginPage }) => {

        await loginPage.fillLoginFormAndSubmit(
            loginData.emptyForm.email,
            loginData.emptyForm.password
        );

        await loginPage.verifyEmailFieldErrorMessage(
            loginData.emptyForm.expectedEmailError
        );

        await loginPage.verifyPasswordErrorMessage(
            loginData.emptyForm.expectedPasswordError
        );


    });

    // 6. Invalid User Error Message Validation

    test('Verify Invalid User Error Message Validation', async ({ loginPage }) => {

        await loginPage.fillLoginFormAndSubmit(
            loginData.invalidUser.email,
            loginData.invalidUser.password
        );
        await loginPage.verifyLoginErrorMessage(
            loginData.invalidUser.expectedErrorMessage
        );

    });

    // --------------------------------------------------
    // Error Message Disappears After Entering Valid Data
    // ----------------------------------------------------

    // 1.Verify EmptyEmail Field Error Message Disappears After Entering Valid Data

    test('Verify Empty Email Field Error Message Disappears After Entering Valid Data', async ({ loginPage }) => {


        // Submit form with empty First Name
        await loginPage.clearEmailField();

        await loginPage.clickLoginButton();

        // Verify error message appears
        await loginPage.verifyEmailFieldErrorMessage(loginData.emptyEmail.expectedEmailError);

        // Enter valid Email
        await loginPage.enterEmail('john.doe@example.com');

        // Verify error message disappears
        await loginPage.verifyEmailErrorIsHidden();

    });

    // 2.Verify Empty Password Field Error Message Disappears After Entering Valid Data

    test('Verify Empty Password Field Error Message Disappears After Entering Valid Data', async ({ loginPage }) => {

        // Submit form with empty Password
        await loginPage.clearPasswordField();

        await loginPage.clickLoginButton();

        // Verify error message appears
        await loginPage.verifyPasswordErrorMessage(loginData.emptyPassword.expectedPasswordError);

        // Enter valid Password
        await loginPage.enterPassword('idhndG123!');

        // Verify error message disappears
        await loginPage.verifyPasswordErrorIsHidden();

    });

    // 3.Verify Invalid Email Field Error Message Disappears After Entering Valid Data

    test('Verify Invalid Email Field Error Message Disappears After Entering Valid Data', async ({ loginPage }) => {

        // Submit form with invalid Email
        await loginPage.enterEmail('invalid-email');
        await loginPage.enterPassword('idhndG123!');
        await loginPage.clickLoginButton();

        // Verify error message appears
        await loginPage.verifyEmailFieldErrorMessage(loginData.invalidEmail.expectedErrorMessage);

        // Enter valid Email
        await loginPage.enterEmail('john.doe@example.com');

        // Verify error message disappears
        await loginPage.verifyEmailErrorIsHidden();

    });

    

    // --------------------------------------------------
    // Password Toggle Functionality Validation
    // ----------------------------------------------------

    // 1. Verify Password is Hidden by Default

    test('Verify Password is Hidden by Default', async ({ loginPage }) => {

        await loginPage.verifyPasswordIsHidden();

    });

    // 2. Verify Password Toggle Functionality

    test('Verify Password Toggle Button Functionality', async ({ loginPage }) => {

        await loginPage.enterPassword(loginData.validUser.password);

        // Verify password is hidden initially
        await loginPage.verifyPasswordIsHidden();

        // Click eye button
        await loginPage.clickPasswordToggleButton();

        // Verify password is visible
        await loginPage.verifyPasswordIsVisible();

        // Click eye button again
        await loginPage.clickPasswordToggleButton();

        // Verify password is hidden again
        await loginPage.verifyPasswordIsHiddenAgain();

    });

    // --------------------------------------------------
    // Successful Login Validation
    // ----------------------------------------------------

    test('Verify Successful Login', async ({ loginPage }) => {

        await loginPage.fillLoginFormAndSubmit(
            loginData.validUser.email,
            loginData.validUser.password
        );  

        await loginPage.verifyLoginPageNavigation();

    });


});