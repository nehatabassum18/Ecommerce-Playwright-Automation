# Ecommerce Playwright Automation

End-to-end UI automation project built with Playwright Test for the demo ecommerce application [Practice Software Testing](https://practicesoftwaretesting.com/).

The project validates the home page, product browsing and filtering, contact form, customer registration, and smoke behavior. It follows the Page Object Model and uses custom Playwright fixtures and reusable test data.

## Technology

- [Playwright Test](https://playwright.dev/) 1.63+
- JavaScript (CommonJS)
- Node.js and npm
- Chromium browser

## Test Coverage

| Area | Suite | Main scenarios |
|---|---|---|
| Smoke | `tests/smoke.spec.js` | Verifies the application loads and has the expected page title |
| Home page | `tests/home.spec.js` | Navigation, categories, languages, sorting, price range, search, filters, brands, sustainability, pagination, and product cards |
| Contact page | `tests/contact.spec.js` | Form fields, attachment upload, validation errors, error clearing, and successful submission |
| Registration | `tests/register.spec.js` | Personal information, address fields, country selection, password visibility and strength, validation, and registration submission |
| Login | `tests/login.spec.js` | Suite structure is present, but it currently contains no active test cases |

## Project Structure

```text
.
|-- fixtures/
|   `-- test-fixtures.js       # Custom fixtures for page objects
|-- pages/
|   |-- HomePage.js            # Home page locators and actions
|   |-- ContactPage.js         # Contact form locators and actions
|   |-- RegisterPage.js        # Registration form locators and actions
|   `-- LoginPage.js           # Login page locators and actions
|-- test-data/
|   |-- contactData.js         # Contact form test values
|   |-- loginData.js           # Login test values
|   |-- registerFormData.js    # Registration test values
|   `-- sample.txt             # File used for attachment upload tests
|-- tests/
|   |-- smoke.spec.js
|   |-- home.spec.js
|   |-- contact.spec.js
|   |-- register.spec.js
|   `-- login.spec.js
|-- playwright.config.js       # Playwright configuration
|-- package.json
`-- package-lock.json
```

## Prerequisites

- Node.js 18 or later
- npm
- Internet access to the target application
- A supported operating environment for Playwright

## Installation

Clone the repository and install dependencies:

```bash
npm install
```

Install the Chromium browser used by this project:

```bash
npx playwright install chromium
```

On Linux, if Playwright reports missing operating system libraries:

```bash
npx playwright install --with-deps chromium
```

## Running Tests

Run the complete suite in Chromium:

```bash
npx playwright test
```

Run a specific suite:

```bash
npx playwright test tests/smoke.spec.js
npx playwright test tests/home.spec.js
npx playwright test tests/contact.spec.js
npx playwright test tests/register.spec.js
```

Run tests by title:

```bash
npx playwright test -g "Verify Contact Form"
```

Run tests with an interactive Playwright interface:

```bash
npx playwright test --ui
```

Run tests without the configured headed mode:

```bash
npx playwright test --headed=false
```

Run tests in debug mode:

```bash
npx playwright test --debug
```

## Playwright Configuration

The settings in `playwright.config.js` include:

- Test directory: `./tests`
- Default test timeout: 30 seconds
- Assertion timeout: 5 seconds
- Fully parallel execution
- Base URL: `https://practicesoftwaretesting.com/`
- Browser project: Desktop Chromium
- Default action timeout: 30 seconds
- Default navigation timeout: 30 seconds
- Custom test ID attribute: `data-test`
- Screenshots and videos retained for failed tests
- HTML and list reporters

The browser is configured to run headed by default. Trace files are collected when a test fails on its first retry.

## Page Object Model

Each page object encapsulates locators and reusable interactions:

- `HomePage` handles navigation, product sorting, searching, category filtering, language selection, and pagination.
- `ContactPage` handles contact form fields, validation, file attachments, and submission.
- `RegisterPage` handles registration fields, country selection, password strength, validation, and submission.
- `LoginPage` handles login form locators and interactions. The login suite can be expanded using this existing page object.

The custom fixtures in `fixtures/test-fixtures.js` expose page objects as Playwright test fixtures such as `homePage`, `contactPage`, `registerPage`, and `loginPage`.

Example:

```javascript
const { test, expect } = require('../fixtures/test-fixtures');

test('verify Home page logo', async ({ homePage }) => {
  await homePage.goto();
  await homePage.verifyHomePageLogo();
});
```

## Test Data

Static test values are kept in `test-data/` to separate form data from test logic. This includes valid and invalid contact/login values, registration values, and the sample file used for attachment testing.

Keep credentials and environment-specific values out of source control. The `loginData.js` file contains example values only and should not contain real production credentials.

## Reports and Artifacts

After a test run, Playwright creates:

- `playwright-report/` - HTML test report
- `test-results/` - screenshots, videos, traces, and the last-run status

Open the latest HTML report:

```bash
npx playwright show-report
```

Generated reports and test artifacts are usually excluded from source control. The installed dependencies in `node_modules/` are also excluded.

## Useful Commands

| Command | Purpose |
|---|---|
| `npx playwright test` | Run all tests |
| `npx playwright test --project=chromium` | Run only the Chromium project |
| `npx playwright test --grep "search"` | Run tests matching text |
| `npx playwright test --workers=1` | Run serially |
| `npx playwright test --repeat-each=2` | Repeat each test twice |
| `npx playwright test --last-failed` | Re-run failed tests |
| `npx playwright codegen https://practicesoftwaretesting.com/` | Record locators and interactions |
| `npx playwright show-report` | Open the HTML report |

## Troubleshooting

**Browser not found**

```bash
npx playwright install chromium
```

**Site cannot be reached**

Verify internet access and confirm `https://practicesoftwaretesting.com/` is available.

**Tests fail only because of timing**

The project has global timeouts of 30 seconds for tests and actions and 5 seconds for assertions. Prefer Playwright locators and web-first assertions instead of fixed delays.

**Headed browser does not appear**

Confirm `headed: true` in `playwright.config.js` or run with `--headed`.
