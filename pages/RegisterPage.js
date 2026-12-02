
const { expect } = require('@playwright/test');

class RegisterPage {

    constructor(page) {

        this.page = page;

        // -----------------------------------------------
        // ----------- Register Form Locators -----------
        // -----------------------------------------------



        // RegisterTitle
        this.registerTitle = page.getByTitle('Register - Practice Software Testing - Toolshop - v5.0');


        // Register Heading
        this.pageHeading = page.getByRole('heading', { name: 'Customer registration' });

        // Register Form
        this.registerForm = page.getByTestId('register-form');


        // -----------------------------------------------
        // -----------Input Field Locators --------------
        // -----------------------------------------------


        // First Name Input
        this.firstNameInput = page.getByTestId('first-name');

        // Last Name Input
        this.lastNameInput = page.getByTestId('last-name');

        // Date of Birth Input
        this.dateOfBirthInput = page.getByTestId('dob');

        // Country Dropdown
        this.countryDropdown = page.getByTestId('country');
        this.countryOptions = this.countryDropdown.locator('option[value]');

        // post code lookup hint text
        this.postalCodeLookupHint = page.getByTestId('postcode-lookup-hint');

        // Postal Code Input
        this.postalCodeInput = page.getByTestId('postal_code');

        // House Number Input
        this.houseNumberInput = page.getByTestId('house_number');

        // Street Input
        this.streetInput = page.getByTestId('street');

        // City Input
        this.cityInput = page.getByTestId('city');

        // State Input
        this.stateInput = page.getByTestId('state');

        // Phone Number Input
        this.phoneNumberInput = page.getByTestId('phone');

        // Email Input
        this.emailInput = page.getByTestId('email');


        // ----------------------------------------------
        // ----------- Password Field Locators ----------
        // -----------------------------------------------


        // Password Input
        this.passwordInput = page.getByTestId('password');

        // Password Eye Icon
        this.passwordEyeIcon = page.locator('button').filter({
            has: page.locator('[data-icon="eye"], [data-icon="eye-slash"]')
        });

        // Password Help Text 
        this.passwordHelp = page.locator('#passwordHelp');

        // Password Requirements List
        this.passwordRequirements = page.locator('#passwordHelp li');

        // pasword strength
        this.passwordStrength = page.locator('.password-strength');

        // password strength labels 
        this.passwordStrengthLabels = page.locator('.strength-labels span');

        // password strength Bar
        this.passwordStrengthBar = page.locator('.strength-bar .fill');



        // ---------- Register Button Locators ----------
        this.registerButton = page.getByTestId('register-submit');



        //  -------------------------------------------
        // ----------Error Message Locators ----------
        // --------------------------------------------


        // First Name Error Message
        this.firstNameError = page.getByTestId('first-name-error');

        // Last Name Error Message
        this.lastNameError = page.getByTestId('last-name-error');

        // Date of Birth Error Message
        this.dateOfBirthError = page.getByTestId('dob-error').locator('> div');

        // Country Error Message
        this.countryError = page.getByTestId('country-error');

        // Postal Code Error Message
        this.postalCodeError = page.getByTestId('postal_code-error');

        // House Number Error Message
        this.houseNumberError = page.getByTestId('house_number-error');

        // Street Error Message
        this.streetError = page.getByTestId('street-error');

        // City Error Message
        this.cityError = page.getByTestId('city-error');

        // State Error Message
        this.stateError = page.getByTestId('state-error');

        // Phone Number Error Message
        this.phoneNumberError = page.getByTestId('phone-error');

        // Email Error Message
        this.emailError = page.getByTestId('email-error');


        // Password Error Message
        this.passwordError = page.getByTestId('password-error');

    }

    // Navigation to RegisterPage
    // --------------------

    async goto() {
        await this.page.goto('https://practicesoftwaretesting.com/auth/register');
    }

    // page Validations
    // ----------------------

    async verifyPageTitle() {
        await expect(this.page).toHaveTitle('Register - Practice Software Testing - Toolshop - v5.0');
    }

    async verifyPageHeading() {
        await expect(this.pageHeading).toBeVisible();
        await expect(this.pageHeading).toHaveText('Customer registration');
    }

    // REGISTER FORM VALIDATIONS METHODS
    // ----------------------------

    // --RegisterForm validation--

    async verifyRegisterForm() {
        await expect(this.registerForm).toBeVisible();

    }

    // --FirstNameField validation--

    async verifyFirstNameInputField() {
        await expect(this.firstNameInput).toBeVisible();
        await expect(this.firstNameInput).toHaveAttribute('placeholder', 'First name *');
        await expect(this.firstNameInput).toHaveAttribute('aria-required', 'true');
    }

    async enterFirstName(firstName) {
        await this.firstNameInput.fill(firstName);
    }

    async verifyFirstNameRequiedMessage() {
        await expect(this.firstNameError).toBeVisible();
        await expect(this.firstNameError).toHaveText('First name is required');
    }

    // --LastNameField validation--

    async verifyLastNameInputField() {
        await expect(this.lastNameInput).toBeVisible();
        await expect(this.lastNameInput).toHaveAttribute('placeholder', 'Your last name *');
        await expect(this.lastNameInput).toHaveAttribute('aria-required', 'true');
    }

    async enterLastName(lastName) {
        await this.lastNameInput.fill(lastName);
    }

    async verifyLastNameRequiedMessage() {
        await expect(this.lastNameError).toBeVisible();
        await expect(this.lastNameError).toHaveText('Last name is required');
    }

    // --DateOfBirthField validation--

    async verifyDateOfBirthInputField() {
        await expect(this.dateOfBirthInput).toBeVisible();
        await expect(this.dateOfBirthInput).toHaveAttribute('placeholder', 'YYYY-MM-DD');
        await expect(this.dateOfBirthInput).toHaveAttribute('aria-required', 'true');
    }


    async enterDateOfBirth(dateOfBirth) {
        await this.dateOfBirthInput.fill(dateOfBirth);
    }

    async verifyDateOfBirthRequiedMessages() {
        await expect(this.dateOfBirthError.nth(0)).toHaveText('Please enter a valid date in YYYY-MM-DD format.');
        await expect(this.dateOfBirthError.nth(1)).toHaveText('Date of Birth is required');
    }

    // --CountryDropdown validation--

    async verifyCountryDropdown() {
        await expect(this.countryDropdown).toBeVisible();
        await expect(this.countryDropdown).toHaveAttribute('aria-required', 'true');
    }

    async selectCountry(country) {
        await this.countryDropdown.selectOption({ value: country });
    }

    async verifyDefaultCountryDropdownValue() {
        await expect(this.countryDropdown.locator('option:checked'))
            .toHaveText('Your country *');

    }

    async verifyCountryDropdownOptions() {
        await this.countryDropdown.waitFor();

        const options = this.countryDropdown.locator('option');

        const count = await options.count();

        console.log('Total options:', count);

        await expect(options).toHaveCount(249);
    }

    async verifyCountryDropdownOptionsText() {
        await expect(this.countryDropdown.locator('option[value="IN"]')
        ).toHaveText('India');

        await expect(this.countryDropdown.locator('option[value="AU"]')
        ).toHaveText('Australia');

        await expect(this.countryDropdown.locator('option[value="JP"]')
        ).toHaveText('Japan');

        await expect(this.countryDropdown.locator('option[value="FR"]')
        ).toHaveText('France');

    }

    // ---Country Dropdown Required Message--

    async verifyCountryDropdownRequiredMessage() {
        await expect(this.countryError).toBeVisible();
        await expect(this.countryError).toHaveText(' Country is required ')

    }

    //----PostalCodeLookupHint Validation---- 

    async verifyPostalCodeLookupHint() {
        await expect(this.postalCodeLookupHint).toBeVisible();
        await expect(this.postalCodeLookupHint).toContainText('Choose your country and enter the postal code and house number. Street, city and state will be filled in automatically.');
    }

    //-----PostalCodeInput Validation-----

    async verifyPostalCodeInputField() {
        await expect(this.postalCodeInput).toBeVisible();
        await expect(this.postalCodeInput).toHaveAttribute('placeholder', 'Your Postcode *');
        await expect(this.postalCodeInput).toHaveAttribute('aria-required', 'true');
    }

    async enterPostalCode(postalCode) {
        await this.postalCodeInput.fill(postalCode);

    }

    // ---PostalCode Required Message--

    async verifyPostalCodeRequiredMessage() {
        await expect(this.postalCodeError).toBeVisible();
        await expect(this.postalCodeError).toHaveText(' Postcode is required ');

    }



    // --HouseNumberInputField Validation---

    async verifyHouseNumberInputField() {
        await expect(this.houseNumberInput).toBeVisible();
        await expect(this.houseNumberInput).toHaveAttribute('placeholder', 'e.g. 42 *');
        await expect(this.houseNumberInput).toHaveAttribute('aria-required', 'true');
    }

    async enterHouseNumber(houseNumber) {
        await this.houseNumberInput.fill(houseNumber);
    }

    // ---HouseNumber Required Message--

    async verifyHouseNumberRequiredMessage() {
        await expect(this.houseNumberError).toBeVisible();
        await expect(this.houseNumberError).toHaveText(' House number is required ')

    }

    // --StreetInputField Validation---

    async verifyStreetInputField() {
        await expect(this.streetInput).toBeVisible();
        await expect(this.streetInput).toHaveAttribute('placeholder', 'Your Street *');
        await expect(this.streetInput).toHaveAttribute('aria-required', 'true');
    }

    async enterStreetName(streetName) {
        await this.streetInput.fill(streetName);
    }

    // ---Street Required message---

    async verifyStreetRequiredMessage() {
        await expect(this.streetError).toBeVisible();
        await expect(this.streetError).toHaveText(' Street is required ')

    }

    // --CityInputField Validation---

    async verifyCityInputField() {
        await expect(this.cityInput).toBeVisible();
        await expect(this.cityInput).toHaveAttribute('placeholder', 'Your City *');
        await expect(this.cityInput).toHaveAttribute('aria-required', 'true');
    }

    async enterCityName(cityName) {
        await this.cityInput.fill(cityName);
    }

    // ---City Required message--

    async verifyCityRequiredMessage() {
        await expect(this.cityError).toBeVisible();
        await expect(this.cityError).toHaveText(' City is required ')
    }

    // --StateInputField Validation---

    async verifyStateInputField() {
        await expect(this.stateInput).toBeVisible();
        await expect(this.stateInput).toHaveAttribute('placeholder', 'Your State *');
        await expect(this.stateInput).toHaveAttribute('aria-required', 'true');
    }

    async enterStateName(stateName) {
        await this.stateInput.fill(stateName);
    }

    // ---State Required message--

    async verifyStateRequiredMessage() {
        await expect(this.stateError).toBeVisible();
        await expect(this.stateError).toHaveText(' State is required ')
    }

    // --PhoneInputField Validation---

    async verifyPhoneInputField() {
        await expect(this.phoneNumberInput).toBeVisible();
        await expect(this.phoneNumberInput).toHaveAttribute('placeholder', 'Your phone *');
        await expect(this.phoneNumberInput).toHaveAttribute('aria-required', 'true');
    }

    async enterPhoneNumber(phone) {
        await this.phoneNumberInput.fill(phone);
    }

    // ---Phone Required message--

    async verifyPhoneRequiredMessage() {
        await expect(this.phoneNumberError).toBeVisible();
        await expect(this.phoneNumberError).toHaveText(' Phone  is required. ')
    }

    // --EmailInputField validation--

    async verifyEmailInputField() {
        await expect(this.emailInput).toBeVisible();
        await expect(this.emailInput).toHaveAttribute('placeholder', 'Your email *');
        await expect(this.emailInput).toHaveAttribute('aria-required', 'true');
    }

    async enterEmail(email) {
        await this.emailInput.fill(email);
    }

    // ---Email Error message--

    async verifyEmailErrorMessage(expectedMessage) {
        await expect(this.emailError).toBeVisible();
        await expect(this.emailError).toHaveText(expectedMessage);
    }


    // --PasswordInputField Validation---

    async verifyPasswordInputField() {
        await expect(this.passwordInput).toBeVisible();
        await expect(this.passwordInput).toHaveAttribute('placeholder', 'Your password');

    }

    async enterPassword(password) {
        await this.passwordInput.fill(password);
    }

    // ---Password Error message--

    async verifyPasswordErrorMessage(expectedMessage) {
        await expect(this.passwordError).toBeVisible();
        for (const message of expectedMessage) {
            await expect(this.passwordError).toContainText(message);
        }
    }


    // --- PasswordEyeIcon Validation---

    async verifyPasswordEyeIcon() {
        await expect(this.passwordEyeIcon).toBeVisible();
        await expect(this.passwordEyeIcon).toHaveAttribute('type', 'button');
        await expect(this.passwordEyeIcon.locator('svg'))
            .toHaveAttribute('aria-hidden', 'true');
        await expect(this.passwordEyeIcon.locator('svg'))
            .toHaveAttribute('data-icon', 'eye');
    }

    async clickPasswordEyeIcon() {
        await this.passwordEyeIcon.click();

    }

    async verifyPasswordIsHidden() {
        await expect(this.passwordInput).toHaveAttribute('type', 'password');
    }

    async verifyPasswordIsShown() {
        await expect(this.passwordInput).toHaveAttribute('type', 'text');
    }

    //--- PasswordHelpText  And  PasswordRequirementsList---

    async verifyPasswordRequirements() {

        await expect(this.passwordHelp).toContainText('Your password must:');

        await expect(this.passwordRequirements).toHaveCount(4);

        await expect(this.passwordRequirements.nth(0))
            .toContainText('Be at least 8 characters long');

        await expect(this.passwordRequirements.nth(1))
            .toContainText('Contain both uppercase and lowercase letters');

        await expect(this.passwordRequirements.nth(2))
            .toContainText('Include at least one number');

        await expect(this.passwordRequirements.nth(3))
            .toContainText('Have at least one special symbol');
    }

    // --PasswordStrength ,PasswordstrengthLabels and passwordstrength Validation---

    async verifyPasswordStrengthText() {
        await expect(this.passwordStrength).toBeVisible();
        await expect(this.passwordStrength).toContainText('Password strength:');
    }


    async verifyPasswordStrengthLabels() {

        await expect(this.passwordStrengthLabels).toHaveCount(5);

        await expect(this.passwordStrengthLabels.nth(0))
            .toHaveText('Weak');

        await expect(this.passwordStrengthLabels.nth(1))
            .toHaveText('Moderate');

        await expect(this.passwordStrengthLabels.nth(2))
            .toHaveText('Strong');

        await expect(this.passwordStrengthLabels.nth(3))
            .toHaveText('Very Strong');

        await expect(this.passwordStrengthLabels.nth(4))
            .toHaveText('Excellent');
    }

    async verifyPasswordStrengthBar(width) {
        await expect(this.passwordStrengthBar)
            .toHaveAttribute('style', `width: ${width}%;`);
    }

    // --verifypasswordStrength--

    async verifyPasswordStrength(expectedStrength) {
        await expect(this.passwordStrength).toContainText(expectedStrength);
    }

    // ---RegisterButton Validation---

    async verifyRegisterButton() {
        await expect(this.registerButton).toBeVisible();
        await expect(this.registerButton).toHaveText('Register');
        await expect(this.registerButton).toHaveAttribute('type', 'submit');
    }

    async clickRegisterButton() {
        await this.registerButton.click();
    }

    // ---Registration Success---

    async verifyRegistrationSuccess() {
        await expect(this.page).toHaveURL('https://practicesoftwaretesting.com/auth/login');
        await expect(this.page.getByRole('heading', { name: 'Login' })).toBeVisible();
    }

    async fillRegisterForm(firstName, lastName, dob, country, postalCode, houseNumber, phone, email, password) {
        await this.enterFirstName(firstName);
        await this.enterLastName(lastName);
        await this.enterDateOfBirth(dob);

        if (country) {
            await this.selectCountry(country);
        }

        await this.enterPostalCode(postalCode);
        await this.enterHouseNumber(houseNumber);
        await this.enterPhoneNumber(phone);
        await this.enterEmail(email);
        await this.enterPassword(password);

    }

    //  ---Expected Address---

    async verifyExpectedAddress(streetName, cityName, stateName) {
        await expect(this.streetInput).toHaveValue(streetName);
        await expect(this.cityInput).toHaveValue(cityName);
        await expect(this.stateInput).toHaveValue(stateName);
    }

    // ---Expected Empty Address---

    async verifyExpectedEmptyAddress(streetName, cityName, stateName) {
        await expect(this.streetInput).toHaveValue(streetName);
        await expect(this.cityInput).toHaveValue(cityName);
        await expect(this.stateInput).toHaveValue(stateName);
    }




}

module.exports = { RegisterPage };