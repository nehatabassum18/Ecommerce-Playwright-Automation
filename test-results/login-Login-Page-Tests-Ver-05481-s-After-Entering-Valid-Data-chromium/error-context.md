# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> Login Page Tests >> Verify Invalid Password Field Error Message Disappears After Entering Valid Data
- Location: tests\login.spec.js:351:10

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/account/
Received string:  "https://practicesoftwaretesting.com/auth/login"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × locator resolved to <html lang="en" data-beasties-container="">…</html>
       - unexpected value "https://practicesoftwaretesting.com/auth/login"

```

```yaml
- text: View the
- link "Documentation":
  - /url: https://testsmith-io.github.io/practice-software-testing/#/
- text: for this application. Practice Black Box Testing & Bug Hunting
- button "Testing Guide"
- button "🐛 Bug Hunting"
- navigation:
  - link "Practice Software Testing - Toolshop":
    - /url: /
    - img
  - menubar "Main menu":
    - menuitem "Home":
      - link "Home":
        - /url: /
    - menuitem "Categories":
      - button "Categories"
    - menuitem "Contact":
      - link "Contact":
        - /url: /contact
    - menuitem "Sign in":
      - link "Sign in":
        - /url: /auth/login
  - button "Select language": EN
- heading "Login" [level=3]
- button "Sign in with Google"
- text: or use Email address *
- textbox "Email address *":
  - /placeholder: Your email
  - text: john.doe@example.com
- text: Password *
- textbox "Password *":
  - /placeholder: Your password
  - text: idhndG123!
- button
- button "Login"
- paragraph:
  - text: Not yet an account?
  - link "Register your account":
    - /url: /auth/register
  - link "Forgot your Password?":
    - /url: /auth/forgot-password
- text: Invalid email or password
- contentinfo:
  - text: Learn & Explore
  - link "Learn Test Automation Hands-on courses for Playwright, Robot Framework, APIs and more":
    - /url: https://onlinecourses.testsmith.io
  - link "API Spector Open-source API testing, mocking and contract testing":
    - /url: https://api-spector.dev
  - link "GitHub Source code, issues and contributions":
    - /url: https://github.com/testsmith-io/practice-software-testing
  - text: This is a DEMO application, used for software testing training purpose. |
  - link "Privacy Policy":
    - /url: /privacy
  - text: "| Banner photo by"
  - link "Barn Images":
    - /url: https://unsplash.com/@barnimages
  - text: "on"
  - link "Unsplash":
    - /url: https://unsplash.com/photos/t5YUoHW6zRo
  - text: . v2.5 | Built 2026-11-26 | Angular 20.0.5
- button "Open chat":
  - img
- button "Show live shop activity"
```

# Test source

```ts
  205 | 
  206 |     // ---PasswordField Validation---
  207 |     // ------------------------------
  208 | 
  209 |     // Verify PasswordField is Visible and Attributes
  210 | 
  211 |     async verifyPasswordFieldIsVisibleAndAttributes() {
  212 |         await expect(this.passwordInput).toBeVisible();
  213 |         await expect(this.passwordInput).toHaveAttribute('placeholder', 'Your password');
  214 |         await expect(this.passwordInput).toHaveAttribute('type', 'password');
  215 | 
  216 |     }
  217 | 
  218 |     // Enter Password in the Input Field
  219 | 
  220 |     async enterPassword(password) {
  221 |         await this.passwordInput.fill(password);
  222 |     }
  223 | 
  224 | 
  225 |     // Verify PasswordToggle Button
  226 |     // ------------------------------
  227 | 
  228 |     // Verify PasswordToggle Button is Visible
  229 | 
  230 |     async verifyPasswordToggleButtonIsVisible() {
  231 |         await expect(this.passwordToggleButton).toBeVisible();
  232 |     }
  233 | 
  234 |     // Click PasswordToggle Button
  235 | 
  236 |     async clickPasswordToggleButton() {
  237 |         await this.passwordToggleButton.click();
  238 |     }
  239 | 
  240 |     // Verify Password Input Text is Visible
  241 | 
  242 |     async verifyPasswordIsVisible() {
  243 |         await expect(this.passwordInput).toHaveAttribute('type', 'text');
  244 |     }
  245 | 
  246 |     // Verify Password Input is Hidden
  247 | 
  248 |     async verifyPasswordIsHidden() {
  249 |         await expect(this.passwordInput).toHaveAttribute('type', 'password');
  250 |     }
  251 | 
  252 | 
  253 |     // Verify PasswordErrorMessage is Visible 
  254 | 
  255 |     async verifyPasswordErrorMessage(expectedMessage) {
  256 |         await expect(this.passwordErrorMessage).toBeVisible();
  257 |         await expect(this.passwordErrorMessage).toHaveText(expectedMessage);
  258 |     }
  259 | 
  260 |     // Verify passwordErrorMessage disappears
  261 | 
  262 |     async verifyPasswordErrorIsHidden() {
  263 |         await expect(this.passwordErrorMessage).toBeHidden();
  264 |     }
  265 | 
  266 |     // Clear Password field
  267 | 
  268 |     async clearPasswordField() {
  269 |         await this.passwordInput.clear();
  270 |     }
  271 | 
  272 |     // Verify LoginErrorMessage 
  273 | 
  274 |     async verifyLoginErrorMessage(expectedMessage) {
  275 |         await expect(this.loginErrorMessage).toBeVisible();
  276 |         await expect(this.loginErrorMessage).toHaveText(expectedMessage);
  277 |     }
  278 | 
  279 |     // Verify loginErrorMessage disappears
  280 | 
  281 |     async verifyLoginErrorIsHidden() {
  282 |         await expect(this.loginErrorMessage).toBeHidden();
  283 |     }
  284 | 
  285 |     // ---Login Button Validation---
  286 |     // ----------------------------------
  287 | 
  288 |     // Verify LoginButton is Visible and Attributes
  289 | 
  290 |     async verifyLoginButtonIsVisibleAndAttributes() {
  291 |         await expect(this.loginButton).toBeVisible();
  292 |         await expect(this.loginButton).toHaveAttribute('type', 'submit');
  293 |         await expect(this.loginButton).toHaveAttribute('aria-label', 'Login');
  294 |     }
  295 | 
  296 |     // Click loginButton
  297 | 
  298 |     async clickLoginButton() {
  299 |         await this.loginButton.click();
  300 |     }
  301 | 
  302 |     // Verify Login Page Navigation
  303 | 
  304 |     async verifyLoginPageNavigation() {
> 305 |         await expect(this.page).toHaveURL(/\/account/);
      |                                 ^ Error: expect(page).toHaveURL(expected) failed
  306 |     }
  307 | 
  308 |     //---- Register Link Validation---
  309 |     // --------------------------------
  310 | 
  311 |     // Verify Register Link is visible and Attributes
  312 | 
  313 |     async verifyRegisterLinkIsVisible() {
  314 |         await expect(this.registerLink).toBeVisible();
  315 |         await expect(this.registerLink).toHaveAttribute('aria-label', 'Register your account');
  316 | 
  317 |     }
  318 | 
  319 |     // Click Register Link
  320 | 
  321 |     async clickRegisterLink() {
  322 |         await this.registerLink.click();
  323 |     }
  324 | 
  325 |     // Verify Register Link Navigation 
  326 | 
  327 |     async verifyRegisterPageNavigation() {
  328 |         await expect(this.page).toHaveURL(/\/auth\/register/);
  329 |     }
  330 | 
  331 |     //---- Forgot Password Link Validation---
  332 |     // --------------------------------------
  333 | 
  334 |     // Verify Forgot Password Link is visible and Attributes
  335 | 
  336 |     async verifyForgotPasswordLinkIsVisible() {
  337 |         await expect(this.forgotPasswordLink).toBeVisible();
  338 |         await expect(this.forgotPasswordLink).toHaveAttribute('aria-label', 'Forgot your Password?');
  339 | 
  340 |     }
  341 | 
  342 |     // Click Forgot Password Link
  343 | 
  344 |     async clickForgotPasswordLink() {
  345 |         await this.forgotPasswordLink.click();
  346 |     }
  347 | 
  348 |     // Verify forgot Password Link Navigation 
  349 | 
  350 |     async verifyForgotPasswordPageNavigation() {
  351 |         await expect(this.page).toHaveURL(/\/auth\/forgot-password/);
  352 | 
  353 |     }
  354 | 
  355 |     // Fill Login Form and Submit
  356 | 
  357 |     async fillLoginFormAndSubmit(email, password) {
  358 | 
  359 |         await this.enterEmail(email);
  360 |         await this.enterPassword(password);
  361 | 
  362 |         await this.clickLoginButton();
  363 |     }
  364 | 
  365 | }
  366 | 
  367 | module.exports = { LoginPage };
  368 | 
  369 | 
  370 | 
  371 | 
  372 | 
  373 | 
  374 | 
  375 | 
  376 | 
  377 | 
  378 | 
  379 | 
  380 | 
  381 | 
  382 | 
  383 | 
  384 | 
  385 | 
  386 | 
  387 | 
  388 | 
  389 | 
```