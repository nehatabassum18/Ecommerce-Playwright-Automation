const { expect } = require('@playwright/test');

class LoginPage {

    constructor(page) {

        this.page = page;

        // --------------------------------
        // -----Login Form Locators--------
        // --------------------------------

        // LoginPage Title
        this.loginTitle = page.getByTitle('Login - Practice Software Testing - Toolshop - v5.0');

        // LoginPage Heading
        this.loginHeading = page.getByRole('heading', { name: 'Login' });

        // SignIn with Google Button
        this.signInGoogleButton = page.getByRole('button', { name: 'Sign in with Google' });

        // Alternative Login Seperation
        this.alternativeLoginSep = page.locator('[aria-label="Alternative login methods"]');

        // Login Form
        this.loginForm = page.getByTestId('login-form');

        // -------------------------------
        // -------Form Labels Locators----
        // -------------------------------

        // Email Address Label
        this.emailAddressLabel = page.getByLabel('Email address *');

        // Password Label
        this.passwordLabel = page.getByLabel('Password *');

        // -----------------------------------------
        // -------Input Fields Locators-------------
        // -----------------------------------------

        // Email Address InputField
        this.emailInput = page.getByTestId('email');

        // Password Input Field
        this.passwordInput = page.getByTestId('password');

        // PasswordToggle Button
        this.passwordToggleButton = page.locator('button.btn-outline-secondary');

        // Login Button
        this.loginButton = page.getByTestId('login-submit');

        // ----------------------------------------
        // -------Error Message Locators------------
        // -----------------------------------------

        // Email Error Message
        this.emailErrorMessage = page.getByTestId('email-error');

        // Password Error Message
        this.passwordErrorMessage = page.getByTestId('password-error');

        // Login Error Message
        this.loginErrorMessage = page.getByTestId('login-error');


        // -----------------------------
        //-------Links locator---------
        // -----------------------------

        // Register Link
        this.registerLink = page.getByTestId('register-link');

        // Forgot Password Link
        this.forgotPasswordLink = page.getByTestId('forgot-password-link');

        // --------------------------   
        // ---Successfull Login---------
        // ---------------------------- 

        // Page Heading
        this.pageHeading = page.getByTestId('page-title');

    }

    // Navigate to Login Page
    // -----------------------------------

    async goto() {
        await this.page.goto('https://practicesoftwaretesting.com/auth/login');
    }


    //--- Verify Login Page Title---

    async verifyLoginPageTitle() {
        await expect(this.page).toHaveTitle('Login - Practice Software Testing - Toolshop - v5.0');
    }

    //--- Verify Login Page Heading---

    async verifyLoginPageHeading() {
        await expect(this.loginHeading).toBeVisible();
        await expect(this.loginHeading).toHaveText('Login');
    }

    // Login Form Validation Methods
    // -----------------------------------

    //--- Verify LoginForm is Visible---

    async verifyLoginFormIsVisible() {
        await expect(this.loginForm).toBeVisible();
    }

    // ---Verify LoginForm Labels are Visible---

    async verifyLoginFormLabelsAreVisible() {
        await expect(this.emailAddressLabel).toBeVisible();
        await expect(this.passwordLabel).toBeVisible();

    }

    // Verify SignIn with Google Button

    async verifySignInWithGoogleButton() {
        await expect(this.signInGoogleButton).toBeVisible();
        await expect(this.signInGoogleButton).toHaveAttribute('type', 'button');
        await expect(this.signInGoogleButton).toHaveAttribute('aria-label', 'Sign in with Google');

    }

    // Verify Click Google Button

    async clickGoogleButton() {
        await this.signInGoogleButton.click();
    }

    // verify Navigating to Google Account

    async verifyNavigationToGoogleAccount() {

        const [googlePage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.signInGoogleButton.click()
        ]);

        await expect(googlePage).toHaveURL(
            /https:\/\/accounts\.google\.com\/v3\/signin\/identifier/
        );

        await expect(
            googlePage.getByRole('textbox', { name: 'Email or phone' })
        ).toBeVisible();

    }

    // verify Alternative Login Seperation

    async verifyAlternativeLoginSeperation() {
        await expect(this.alternativeLoginSep).toBeVisible();
        await expect(this.alternativeLoginSep).toHaveText('or use');

    }

    // ---EmailField Validation---
    // ------------------------------

    // Verify EmailField is Visible and Attributes

    async verifyEmailFieldIsVisibleAndAttributes() {
        await expect(this.emailInput).toBeVisible();
        await expect(this.emailInput).toHaveAttribute('placeholder', 'Your email');
        await expect(this.emailInput).toHaveAttribute('type', 'email');
        await expect(this.emailInput).toHaveAttribute('aria-required', 'true');

    }

    // Enter Email in the Input Field

    async enterEmail(email) {
        await this.emailInput.fill(email);
    }

    // Verify EmailErrorMessage is Visible and Text

    async verifyEmailFieldErrorMessage(expectedMessage) {
        await expect(this.emailErrorMessage).toBeVisible();
        await expect(this.emailErrorMessage).toHaveText(expectedMessage);
    }

    // Verify EmailErrorMessage disappears

    async verifyEmailErrorIsHidden() {
        await expect(this.emailErrorMessage).toBeHidden();
    }


    // Clear Email field

    async clearEmailField() {
        await this.emailInput.clear();
    }

    // ---PasswordField Validation---
    // ------------------------------

    // Verify PasswordField is Visible and Attributes

    async verifyPasswordFieldIsVisibleAndAttributes() {
        await expect(this.passwordInput).toBeVisible();
        await expect(this.passwordInput).toHaveAttribute('placeholder', 'Your password');
        await expect(this.passwordInput).toHaveAttribute('type', 'password');

    }

    // Enter Password in the Input Field

    async enterPassword(password) {
        await this.passwordInput.fill(password);
    }


    // Verify PasswordToggle Button
    // ------------------------------

    // Verify PasswordToggle Button is Visible

    async verifyPasswordToggleButtonIsVisible() {
        await expect(this.passwordToggleButton).toBeVisible();
    }

    // Click PasswordToggle Button

    async clickPasswordToggleButton() {
        await this.passwordToggleButton.click();
    }

    

    // Verify Password Input is Hidden by default

    async verifyPasswordIsHidden() {
        await expect(this.passwordInput).toHaveAttribute('type', 'password');
    }

    // Verify Password Input Text is Visible

    async verifyPasswordIsVisible() {
        await expect(this.passwordInput).toHaveAttribute('type', 'text');
    }

    // Verify Password is Hidden Again
    async verifyPasswordIsHiddenAgain() {
        await expect(this.passwordInput).toHaveAttribute('type', 'password');
    }


    // Verify PasswordErrorMessage is Visible 

    async verifyPasswordErrorMessage(expectedMessage) {
        await expect(this.passwordErrorMessage).toBeVisible();
        await expect(this.passwordErrorMessage).toHaveText(expectedMessage);
    }

    // Verify passwordErrorMessage disappears

    async verifyPasswordErrorIsHidden() {
        await expect(this.passwordErrorMessage).toBeHidden();
    }

    // Clear Password field

    async clearPasswordField() {
        await this.passwordInput.clear();
    }

    // Verify LoginErrorMessage 

    async verifyLoginErrorMessage(expectedMessage) {
        await expect(this.loginErrorMessage).toBeVisible();
        await expect(this.loginErrorMessage).toHaveText(expectedMessage);
    }

    // Verify loginErrorMessage disappears

    async verifyLoginErrorIsHidden() {
        await expect(this.loginErrorMessage).toBeHidden();
    }

    // ---Login Button Validation---
    // ----------------------------------

    // Verify LoginButton is Visible and Attributes

    async verifyLoginButtonIsVisibleAndAttributes() {
        await expect(this.loginButton).toBeVisible();
        await expect(this.loginButton).toHaveAttribute('type', 'submit');
        await expect(this.loginButton).toHaveAttribute('aria-label', 'Login');
    }

    // Click loginButton

    async clickLoginButton() {
        await this.loginButton.click();
    }

    // Verify Login Page Navigation

    async verifyLoginPageNavigation() {
        await expect(this.page).toHaveURL(/\/account/);
    }

    //---- Register Link Validation---
    // --------------------------------

    // Verify Register Link is visible and Attributes

    async verifyRegisterLinkIsVisible() {
        await expect(this.registerLink).toBeVisible();
        await expect(this.registerLink).toHaveAttribute('aria-label', 'Register your account');

    }

    // Click Register Link

    async clickRegisterLink() {
        await this.registerLink.click();
    }

    // Verify Register Link Navigation 

    async verifyRegisterPageNavigation() {
        await expect(this.page).toHaveURL(/\/auth\/register/);
    }

    //---- Forgot Password Link Validation---
    // --------------------------------------

    // Verify Forgot Password Link is visible and Attributes

    async verifyForgotPasswordLinkIsVisible() {
        await expect(this.forgotPasswordLink).toBeVisible();
        await expect(this.forgotPasswordLink).toHaveAttribute('aria-label', 'Forgot your Password?');

    }

    // Click Forgot Password Link

    async clickForgotPasswordLink() {
        await this.forgotPasswordLink.click();
    }

    // Verify forgot Password Link Navigation 

    async verifyForgotPasswordPageNavigation() {
        await expect(this.page).toHaveURL(/\/auth\/forgot-password/);

    }

    // Fill Login Form and Submit

    async fillLoginFormAndSubmit(email, password) {

        await this.enterEmail(email);
        await this.enterPassword(password);

        await this.clickLoginButton();
    }

}

module.exports = { LoginPage };





















