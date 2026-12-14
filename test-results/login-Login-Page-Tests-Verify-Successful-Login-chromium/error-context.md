# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> Login Page Tests >> Verify Successful Login
- Location: tests\login.spec.js:390:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/account/
Received string:  "https://practicesoftwaretesting.com/auth/login"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    12 × locator resolved to <html lang="en" data-beasties-container="">…</html>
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
  240 |     
  241 | 
  242 |     // Verify Password Input is Hidden by default
  243 | 
  244 |     async verifyPasswordIsHidden() {
  245 |         await expect(this.passwordInput).toHaveAttribute('type', 'password');
  246 |     }
  247 | 
  248 |     // Verify Password Input Text is Visible
  249 | 
  250 |     async verifyPasswordIsVisible() {
  251 |         await expect(this.passwordInput).toHaveAttribute('type', 'text');
  252 |     }
  253 | 
  254 |     // Verify Password is Hidden Again
  255 |     async verifyPasswordIsHiddenAgain() {
  256 |         await expect(this.passwordInput).toHaveAttribute('type', 'password');
  257 |     }
  258 | 
  259 | 
  260 |     // Verify PasswordErrorMessage is Visible 
  261 | 
  262 |     async verifyPasswordErrorMessage(expectedMessage) {
  263 |         await expect(this.passwordErrorMessage).toBeVisible();
  264 |         await expect(this.passwordErrorMessage).toHaveText(expectedMessage);
  265 |     }
  266 | 
  267 |     // Verify passwordErrorMessage disappears
  268 | 
  269 |     async verifyPasswordErrorIsHidden() {
  270 |         await expect(this.passwordErrorMessage).toBeHidden();
  271 |     }
  272 | 
  273 |     // Clear Password field
  274 | 
  275 |     async clearPasswordField() {
  276 |         await this.passwordInput.clear();
  277 |     }
  278 | 
  279 |     // Verify LoginErrorMessage 
  280 | 
  281 |     async verifyLoginErrorMessage(expectedMessage) {
  282 |         await expect(this.loginErrorMessage).toBeVisible();
  283 |         await expect(this.loginErrorMessage).toHaveText(expectedMessage);
  284 |     }
  285 | 
  286 |     // Verify loginErrorMessage disappears
  287 | 
  288 |     async verifyLoginErrorIsHidden() {
  289 |         await expect(this.loginErrorMessage).toBeHidden();
  290 |     }
  291 | 
  292 |     // ---Login Button Validation---
  293 |     // ----------------------------------
  294 | 
  295 |     // Verify LoginButton is Visible and Attributes
  296 | 
  297 |     async verifyLoginButtonIsVisibleAndAttributes() {
  298 |         await expect(this.loginButton).toBeVisible();
  299 |         await expect(this.loginButton).toHaveAttribute('type', 'submit');
  300 |         await expect(this.loginButton).toHaveAttribute('aria-label', 'Login');
  301 |     }
  302 | 
  303 |     // Click loginButton
  304 | 
  305 |     async clickLoginButton() {
  306 |         await this.loginButton.click();
  307 |     }
  308 | 
  309 |     // Verify Login Page Navigation
  310 | 
  311 |     async verifyLoginPageNavigation() {
> 312 |         await expect(this.page).toHaveURL(/\/account/);
      |                                 ^ Error: expect(page).toHaveURL(expected) failed
  313 |     }
  314 | 
  315 |     //---- Register Link Validation---
  316 |     // --------------------------------
  317 | 
  318 |     // Verify Register Link is visible and Attributes
  319 | 
  320 |     async verifyRegisterLinkIsVisible() {
  321 |         await expect(this.registerLink).toBeVisible();
  322 |         await expect(this.registerLink).toHaveAttribute('aria-label', 'Register your account');
  323 | 
  324 |     }
  325 | 
  326 |     // Click Register Link
  327 | 
  328 |     async clickRegisterLink() {
  329 |         await this.registerLink.click();
  330 |     }
  331 | 
  332 |     // Verify Register Link Navigation 
  333 | 
  334 |     async verifyRegisterPageNavigation() {
  335 |         await expect(this.page).toHaveURL(/\/auth\/register/);
  336 |     }
  337 | 
  338 |     //---- Forgot Password Link Validation---
  339 |     // --------------------------------------
  340 | 
  341 |     // Verify Forgot Password Link is visible and Attributes
  342 | 
  343 |     async verifyForgotPasswordLinkIsVisible() {
  344 |         await expect(this.forgotPasswordLink).toBeVisible();
  345 |         await expect(this.forgotPasswordLink).toHaveAttribute('aria-label', 'Forgot your Password?');
  346 | 
  347 |     }
  348 | 
  349 |     // Click Forgot Password Link
  350 | 
  351 |     async clickForgotPasswordLink() {
  352 |         await this.forgotPasswordLink.click();
  353 |     }
  354 | 
  355 |     // Verify forgot Password Link Navigation 
  356 | 
  357 |     async verifyForgotPasswordPageNavigation() {
  358 |         await expect(this.page).toHaveURL(/\/auth\/forgot-password/);
  359 | 
  360 |     }
  361 | 
  362 |     // Fill Login Form and Submit
  363 | 
  364 |     async fillLoginFormAndSubmit(email, password) {
  365 | 
  366 |         await this.enterEmail(email);
  367 |         await this.enterPassword(password);
  368 | 
  369 |         await this.clickLoginButton();
  370 |     }
  371 | 
  372 | }
  373 | 
  374 | module.exports = { LoginPage };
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
  390 | 
  391 | 
  392 | 
  393 | 
  394 | 
  395 | 
  396 | 
```