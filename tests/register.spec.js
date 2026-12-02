const { test, expect } = require('../fixtures/test-fixtures');
const { registerFormData } = require('../test-data/registerFormData');

test.describe('Register Page Tests', () => {

    // Open Register page before every test
    test.beforeEach(async ({ registerPage }) => {

        await registerPage.goto();

    });

    // -----------------------
    // Page Title
    // .....................

    test('verify Register Page Title', async ({ registerPage }) => {

        await registerPage.verifyPageTitle();

    });

    // -----------------------
    // Page Heading
    // .....................

    test('verify Register Page Heading', async ({ registerPage }) => {

        await registerPage.verifyPageHeading();

    });

    // REGISTER FORM VALIDATIONS
    // ----------------------------

    // --RegisterForm validation--

    test('verify Register Form', async ({ registerPage }) => {

        await registerPage.verifyRegisterForm();

    });


    // --FirstNameField validation--

    test('verify FirstName Input Field', async ({ registerPage }) => {

        await registerPage.verifyFirstNameInputField();

    });

    //-- FirstNameField accept valid Name

    test('verify Name Field accept valid Name', async ({ registerPage }) => {

        await registerPage.enterFirstName(registerFormData.validUser.firstName);

        await expect(registerPage.firstNameInput).toHaveValue(registerFormData.validUser.firstName);

    });


    // --LastName Field validation--

    test('verify LastName Input Field', async ({ registerPage }) => {

        await registerPage.verifyLastNameInputField();

    });

    //-- LastName Field accept valid Name

    test('verify LastName Field accept valid Name', async ({ registerPage }) => {

        await registerPage.enterLastName(registerFormData.validUser.lastName);

        await expect(registerPage.lastNameInput).toHaveValue(registerFormData.validUser.lastName);

    });

    // ---LastName Field Error Message Validation---

    /*test('verify LastName Field Error Message Validation', async ({ registerPage }) => {   

        await registerPage.enterLastName(registerFormData.emptyLastName.lastName);

        await registerPage.clickRegisterButton();

        await registerPage.verifyLastNameErrorMessage();

    });*/

    // --DateOfBirth Field validation--

    test('verify DateOfBirth Input Field', async ({ registerPage }) => {

        await registerPage.verifyDateOfBirthInputField();

    });

    //-- DateOfBirth Field accept valid Name

    test('verify Date of Birth Field accept valid Name', async ({ registerPage }) => {

        await registerPage.enterDateOfBirth(registerFormData.validUser.dob);

        await expect(registerPage.dateOfBirthInput).toHaveValue(registerFormData.validUser.dob);

    });

    // ---Date of Birth Field Error Message Validation---

    /*test('verify Date of Birth Field Error Message Validation', async ({ registerPage }) => {   

        await registerPage.enterDateOfBirth(registerFormData.emptyDob.dob);

        await registerPage.clickRegisterButton();

        await registerPage.verifyDateOfBirthErrorMessages();

    });*/

    // ---Country Dropdown Field Validation---

    test('verify Country Dropdown Field Validation', async ({ registerPage }) => {

        await registerPage.verifyCountryDropdown();

    });

    //--- selecting an option in dropdown---

    test('verify selecting an option', async ({ registerPage }) => {

        await registerPage.selectCountry(registerFormData.validUser.country);

        await expect(registerPage.countryDropdown)
            .toHaveValue(registerFormData.validUser.country);

    });

    //--- verify default country dropdown value---

    test('verify defaut Country dropdown value', async ({ registerPage }) => {

        await registerPage.verifyDefaultCountryDropdownValue();

    });

    //---Verify Country dropdown options---

    test('verify Country dropdown options', async ({ registerPage }) => {

        await registerPage.verifyCountryDropdownOptions();

    });

    //---Verify Country dropdown options Text ---

    test('verify Country dropdown options Text', async ({ registerPage }) => {

        await registerPage.verifyCountryDropdownOptionsText();

    })

    //----Postal Code Lookup Hint Validation---- 
    test('verify Postal Code Lookup Hint Validation', async ({ registerPage }) => {

        await registerPage.verifyPostalCodeLookupHint();

    });

    //-----PostalCodeInput Validation-----

    test('verify Postal Code Input Field Validation', async ({ registerPage }) => {

        await registerPage.verifyPostalCodeInputField();

    });

    // ---PostalCodeInput accept valid Postal Code---

    test('verify Postal Code Input Field accept valid Postal Code', async ({ registerPage }) => {

        await registerPage.enterPostalCode(registerFormData.validUser.postalCode);

        await expect(registerPage.postalCodeInput).toHaveValue(registerFormData.validUser.postalCode);

    });

    //--HouseNumberInputField Validation---

    test('verify House Number Input Field Validation', async ({ registerPage }) => {

        await registerPage.verifyHouseNumberInputField();

    });

    // ---HouseNumberInputField accept valid House Number---

    test('verify House Number Input Field accept valid House Number', async ({ registerPage }) => {

        await registerPage.enterHouseNumber(registerFormData.validUser.houseNumber);

        await expect(registerPage.houseNumberInput).toHaveValue(registerFormData.validUser.houseNumber);

    });

    // --StreetInputField Validation---

    test('verify Street Input Field Validation', async ({ registerPage }) => {

        await registerPage.verifyStreetInputField();

    });

    // StreetInputField accept valid Street Name

    test('verify Street Input Field accept valid Street Name', async ({ registerPage }) => {

        await registerPage.enterStreetName(registerFormData.manualAddress.streetName);

        await expect(registerPage.streetInput).toHaveValue(registerFormData.manualAddress.streetName);

    });

    // --CityInputField Validation---

    test('verify City Input Field Validation', async ({ registerPage }) => {

        await registerPage.verifyCityInputField();

    });

    // ---CityInputField accept valid City Name---

    test('verify City Input Field accept valid City Name', async ({ registerPage }) => {

        await registerPage.enterCityName(registerFormData.manualAddress.cityName);

        await expect(registerPage.cityInput).toHaveValue(registerFormData.manualAddress.cityName);

    });

    // --StateInputField Validation---

    test('verify State Input Field Validation', async ({ registerPage }) => {

        await registerPage.verifyStateInputField();

    });

    // ---StateInputField accept valid State Name---

    test('verify State Input Field accept valid State Name', async ({ registerPage }) => {

        await registerPage.enterStateName(registerFormData.manualAddress.stateName);

        await expect(registerPage.stateInput).toHaveValue(registerFormData.manualAddress.stateName);

    });

    // --PhoneInputField Validation---

    test('verify Phone Input Field Validation', async ({ registerPage }) => {

        await registerPage.verifyPhoneInputField();

    });

    // ---PhoneInputField accept valid Phone Number---

    test('verify Phone Input Field accept valid Phone Number', async ({ registerPage }) => {

        await registerPage.enterPhoneNumber(registerFormData.validUser.phone);

        await expect(registerPage.phoneNumberInput).toHaveValue(registerFormData.validUser.phone);

    });

    // --EmailInputField validation--

    test('verify Email Input Field Validation', async ({ registerPage }) => {

        await registerPage.verifyEmailInputField();

    });

    // ---EmailInputField accept valid Email---

    test('verify Email Input Field accept valid Email', async ({ registerPage }) => {

        await registerPage.enterEmail(registerFormData.validUser.email);

        await expect(registerPage.emailInput).toHaveValue(registerFormData.validUser.email);

    });

    // --PasswordInputField Validation---

    test('verify Password Input Field Validation', async ({ registerPage }) => {

        await registerPage.verifyPasswordInputField();

    });

    // ---PasswordInputField accept valid Password---

    test('verify Password Input Field accept valid Password', async ({ registerPage }) => {

        await registerPage.enterPassword(registerFormData.validUser.password);

        await expect(registerPage.passwordInput).toHaveValue(registerFormData.validUser.password);

    });

    // --- PasswordEyeIcon Validation---

    test('verify Password Eye Icon Validation', async ({ registerPage }) => {

        await registerPage.verifyPasswordEyeIcon();

    });

    // ---Click PasswordEyeIcon to show password---

    test('verify Click Password Eye Icon to show password', async ({ registerPage }) => {

        await registerPage.clickPasswordEyeIcon();

        await expect(registerPage.passwordInput).toHaveAttribute('type', 'text');

    });

    // --Click PasswordEyeIcon to hide password---

    test('verify Click Password Eye Icon to hide password', async ({ registerPage }) => {

        // Show password
        await registerPage.clickPasswordEyeIcon();

        await registerPage.verifyPasswordIsShown();

        // Hide password
        await registerPage.clickPasswordEyeIcon();

        await registerPage.verifyPasswordIsHidden();

    });

    //--- PasswordHelpText And PasswordRequirementsList---

    test('verify Password Help Text and Password Requirements List', async ({ registerPage }) => {

        await registerPage.verifyPasswordRequirements();

    });

    // --PasswordStrength ,PasswordstrengthLabels and passwordstrengthBar Validation---

    test('verify Password Strength, Password Strength Labels and Password Strength  BarValidation', async ({ registerPage }) => {

        await registerPage.verifyPasswordStrengthText();
        await registerPage.verifyPasswordStrengthLabels();
        await registerPage.verifyPasswordStrengthBar(0);

    });

    //  ---RegisterButton Validation---

    test('verify Register Button Validation', async ({ registerPage }) => {

        await registerPage.verifyRegisterButton();

    });

    /* // Valid RegisterForm Submission
 
     test('verify Valid RegisterForm Submission', async ({ registerPage }) => {
 
         await registerPage.fillRegisterForm(
 
             registerFormData.validUser.firstName,
             registerFormData.validUser.lastName,
             registerFormData.validUser.dob,
             registerFormData.validUser.country,
             registerFormData.validUser.postalCode,
             registerFormData.validUser.houseNumber,
             registerFormData.validUser.phone,
             registerFormData.validUser.email,
             registerFormData.validUser.password
         )
 
         await registerPage.verifyExpectedAddress(
             registerFormData.expectedAddress.streetName,
             registerFormData.expectedAddress.cityName,
             registerFormData.expectedAddress.stateName
 
         );
 
         await registerPage.clickRegisterButton();
         await registerPage.verifyRegistrationSuccess();
 
     });*/

    // ---------------------------
    //  REQUIRED FIELD VALIDATION 
    //  ------------------------------

    // 1.Required FirstName Field Validation

    test('Validate First Name field is Required', async ({ registerPage }) => {

        await registerPage.fillRegisterForm(

            registerFormData.emptyFirstName.firstName,
            registerFormData.emptyFirstName.lastName,
            registerFormData.emptyFirstName.dob,
            registerFormData.emptyFirstName.country,
            registerFormData.emptyFirstName.postalCode,
            registerFormData.emptyFirstName.houseNumber,
            registerFormData.emptyFirstName.phone,
            registerFormData.emptyFirstName.email,
            registerFormData.emptyFirstName.password
        );

        await registerPage.verifyExpectedAddress(
            registerFormData.expectedAddress.streetName,
            registerFormData.expectedAddress.cityName,
            registerFormData.expectedAddress.stateName

        );

        await registerPage.clickRegisterButton();
        await registerPage.verifyFirstNameRequiedMessage();

    });

    // 2.Required LastName Field Validation

    test('Validate Last Name field is Required', async ({ registerPage }) => {

        await registerPage.fillRegisterForm(

            registerFormData.emptyLastName.firstName,
            registerFormData.emptyLastName.lastName,
            registerFormData.emptyLastName.dob,
            registerFormData.emptyLastName.country,
            registerFormData.emptyLastName.postalCode,
            registerFormData.emptyLastName.houseNumber,
            registerFormData.emptyLastName.phone,
            registerFormData.emptyLastName.email,
            registerFormData.emptyLastName.password
        )

        await registerPage.verifyExpectedAddress(
            registerFormData.expectedAddress.streetName,
            registerFormData.expectedAddress.cityName,
            registerFormData.expectedAddress.stateName

        );

        await registerPage.clickRegisterButton();
        await registerPage.verifyLastNameRequiedMessage();

    });

    // 3.Required Date of Birth Field Validation

    test('Validate Date Of Birth field is Required', async ({ registerPage }) => {

        await registerPage.fillRegisterForm(

            registerFormData.emptyDob.firstName,
            registerFormData.emptyDob.lastName,
            registerFormData.emptyDob.dob,
            registerFormData.emptyDob.country,
            registerFormData.emptyDob.postalCode,
            registerFormData.emptyDob.houseNumber,
            registerFormData.emptyDob.phone,
            registerFormData.emptyDob.email,
            registerFormData.emptyDob.password
        )

        await registerPage.verifyExpectedAddress(
            registerFormData.expectedAddress.streetName,
            registerFormData.expectedAddress.cityName,
            registerFormData.expectedAddress.stateName

        );

        await registerPage.clickRegisterButton();
        await registerPage.verifyDateOfBirthRequiedMessages();

    });


    // 4.Required Country Dropdown Validation

    test('Validate Country Dropdown is Required', async ({ registerPage }) => {

        await registerPage.fillRegisterForm(

            registerFormData.emptyCountry.firstName,
            registerFormData.emptyCountry.lastName,
            registerFormData.emptyCountry.dob,
            registerFormData.emptyCountry.country,
            registerFormData.emptyCountry.postalCode,
            registerFormData.emptyCountry.houseNumber,
            registerFormData.emptyCountry.phone,
            registerFormData.emptyCountry.email,
            registerFormData.emptyCountry.password
        );

        await registerPage.verifyExpectedEmptyAddress(
            registerFormData.expectedEmptyAddress.streetName,
            registerFormData.expectedEmptyAddress.cityName,
            registerFormData.expectedEmptyAddress.stateName

        );

        await registerPage.clickRegisterButton();
        await registerPage.verifyCountryDropdownRequiredMessage();
        await registerPage.verifyStreetRequiredMessage();
        await registerPage.verifyCityRequiredMessage();
        await registerPage.verifyStateRequiredMessage();

    });

    // 5.Valid Address AutoFill Validation

    test('Verify Valid Address Auto Fill', async ({ registerPage }) => {

        await registerPage.selectCountry(
            registerFormData.validAddress.country
        );

        await registerPage.enterPostalCode(
            registerFormData.validAddress.postalCode
        );

        await registerPage.enterHouseNumber(
            registerFormData.validAddress.houseNumber
        );

        await registerPage.verifyExpectedAddress(
            registerFormData.expectedAddress.streetName,
            registerFormData.expectedAddress.cityName,
            registerFormData.expectedAddress.stateName
        );
    });

    // 6.Empty Postal Code Validation

    test('Verify Empty Postal Code', async ({ registerPage }) => {

        await registerPage.selectCountry(
            registerFormData.emptyPostalCode.country
        );

        await registerPage.enterPostalCode(
            registerFormData.emptyPostalCode.postalCode
        );

        await registerPage.enterHouseNumber(
            registerFormData.emptyPostalCode.houseNumber
        );

        await registerPage.verifyExpectedEmptyAddress(
            registerFormData.expectedEmptyAddress.streetName,
            registerFormData.expectedEmptyAddress.cityName,
            registerFormData.expectedEmptyAddress.stateName
        );

        await registerPage.clickRegisterButton();

        await registerPage.verifyPostalCodeRequiredMessage();
    });

    // 7.Empty House Number Validation

    test('Verify Empty House Number', async ({ registerPage }) => {

        await registerPage.selectCountry(
            registerFormData.emptyHouseNumber.country
        );

        await registerPage.enterPostalCode(
            registerFormData.emptyHouseNumber.postalCode
        );

        await registerPage.enterHouseNumber(
            registerFormData.emptyHouseNumber.houseNumber
        );

        await registerPage.verifyExpectedEmptyAddress(
            registerFormData.expectedEmptyAddress.streetName,
            registerFormData.expectedEmptyAddress.cityName,
            registerFormData.expectedEmptyAddress.stateName
        );

        await registerPage.clickRegisterButton();

        await registerPage.verifyHouseNumberRequiredMessage();
    });

    // 7.Empty Phone Number Validation

    test('Validate Phone Number field is Required', async ({ registerPage }) => {

        await registerPage.fillRegisterForm(

            registerFormData.emptyPhone.firstName,
            registerFormData.emptyPhone.lastName,
            registerFormData.emptyPhone.dob,
            registerFormData.emptyPhone.country,
            registerFormData.emptyPhone.postalCode,
            registerFormData.emptyPhone.houseNumber,
            registerFormData.emptyPhone.phone,
            registerFormData.emptyPhone.email,
            registerFormData.emptyPhone.password
        )

        await registerPage.verifyExpectedAddress(
            registerFormData.expectedAddress.streetName,
            registerFormData.expectedAddress.cityName,
            registerFormData.expectedAddress.stateName

        );

        await registerPage.clickRegisterButton();
        await registerPage.verifyPhoneRequiredMessage();

    });


    // 8.Empty Email Required Message Validation

    test('Validate Email Required Message ', async ({ registerPage }) => {

        await registerPage.fillRegisterForm(

            registerFormData.emptyEmail.firstName,
            registerFormData.emptyEmail.lastName,
            registerFormData.emptyEmail.dob,
            registerFormData.emptyEmail.country,
            registerFormData.emptyEmail.postalCode,
            registerFormData.emptyEmail.houseNumber,
            registerFormData.emptyEmail.phone,
            registerFormData.emptyEmail.email,
            registerFormData.emptyEmail.password
        )

        await registerPage.verifyExpectedAddress(
            registerFormData.expectedAddress.streetName,
            registerFormData.expectedAddress.cityName,
            registerFormData.expectedAddress.stateName

        );

        await registerPage.clickRegisterButton();
        await registerPage.verifyEmailErrorMessage(registerFormData.emptyEmail.expectedError);

    });


    // 9.Invalid Email Required Message Validation

    test('Validate Invalid Email Required Message ', async ({ registerPage }) => {

        await registerPage.fillRegisterForm(

            registerFormData.invalidEmail.firstName,
            registerFormData.invalidEmail.lastName,
            registerFormData.invalidEmail.dob,
            registerFormData.invalidEmail.country,
            registerFormData.invalidEmail.postalCode,
            registerFormData.invalidEmail.houseNumber,
            registerFormData.invalidEmail.phone,
            registerFormData.invalidEmail.email,
            registerFormData.invalidEmail.password
        )

        await registerPage.verifyExpectedAddress(
            registerFormData.expectedAddress.streetName,
            registerFormData.expectedAddress.cityName,
            registerFormData.expectedAddress.stateName

        );

        await registerPage.clickRegisterButton();
        await registerPage.verifyEmailErrorMessage(registerFormData.invalidEmail.expectedError);

    });

    // 10.Empty Password Required Message Validation

    test('Validate Empty Password Required Message ', async ({ registerPage }) => {

        await registerPage.fillRegisterForm(

            registerFormData.emptyPassword.firstName,
            registerFormData.emptyPassword.lastName,
            registerFormData.emptyPassword.dob,
            registerFormData.emptyPassword.country,
            registerFormData.emptyPassword.postalCode,
            registerFormData.emptyPassword.houseNumber,
            registerFormData.emptyPassword.phone,
            registerFormData.emptyPassword.email,
            registerFormData.emptyPassword.password
        )

        await registerPage.verifyExpectedAddress(
            registerFormData.expectedAddress.streetName,
            registerFormData.expectedAddress.cityName,
            registerFormData.expectedAddress.stateName

        );

        await registerPage.clickRegisterButton();
        await registerPage.verifyPasswordErrorMessage(registerFormData.emptyPassword.expectedMessage);

    });

    // 11.Short Password Required Message Validation

    test('Validate Short Password Required Message ', async ({ registerPage }) => {

        await registerPage.fillRegisterForm(

            registerFormData.shortPassword.firstName,
            registerFormData.shortPassword.lastName,
            registerFormData.shortPassword.dob,
            registerFormData.shortPassword.country,
            registerFormData.shortPassword.postalCode,
            registerFormData.shortPassword.houseNumber,
            registerFormData.shortPassword.phone,
            registerFormData.shortPassword.email,
            registerFormData.shortPassword.password
        )

        await registerPage.verifyExpectedAddress(
            registerFormData.expectedAddress.streetName,
            registerFormData.expectedAddress.cityName,
            registerFormData.expectedAddress.stateName

        );

        await registerPage.clickRegisterButton();
        await registerPage.verifyPasswordErrorMessage(registerFormData.shortPassword.expectedMessage);

    });


    // 12.Password Without UpperCase Required Message Validation

    test('Validate Password Without Uppercase Required Message ', async ({ registerPage }) => {

        await registerPage.fillRegisterForm(

            registerFormData.passwordWithoutUppercase.firstName,
            registerFormData.passwordWithoutUppercase.lastName,
            registerFormData.passwordWithoutUppercase.dob,
            registerFormData.passwordWithoutUppercase.country,
            registerFormData.passwordWithoutUppercase.postalCode,
            registerFormData.passwordWithoutUppercase.houseNumber,
            registerFormData.passwordWithoutUppercase.phone,
            registerFormData.passwordWithoutUppercase.email,
            registerFormData.passwordWithoutUppercase.password
        )

        await registerPage.verifyExpectedAddress(
            registerFormData.expectedAddress.streetName,
            registerFormData.expectedAddress.cityName,
            registerFormData.expectedAddress.stateName

        );

        await registerPage.clickRegisterButton();
        await registerPage.verifyPasswordErrorMessage(registerFormData.passwordWithoutUppercase.expectedMessage);

    });

    // 13.Password Without LowerCase Required Message Validation

    test('Validate Password Without Lowercase Required Message ', async ({ registerPage }) => {

        await registerPage.fillRegisterForm(

            registerFormData.passwordWithoutLowercase.firstName,
            registerFormData.passwordWithoutLowercase.lastName,
            registerFormData.passwordWithoutLowercase.dob,
            registerFormData.passwordWithoutLowercase.country,
            registerFormData.passwordWithoutLowercase.postalCode,
            registerFormData.passwordWithoutLowercase.houseNumber,
            registerFormData.passwordWithoutLowercase.phone,
            registerFormData.passwordWithoutLowercase.email,
            registerFormData.passwordWithoutLowercase.password
        )

        await registerPage.verifyExpectedAddress(
            registerFormData.expectedAddress.streetName,
            registerFormData.expectedAddress.cityName,
            registerFormData.expectedAddress.stateName

        );

        await registerPage.clickRegisterButton();
        await registerPage.verifyPasswordErrorMessage(registerFormData.passwordWithoutLowercase.expectedMessage);

    });

    // 14.Password Without Number Required Message Validation

    test('Validate Password Without Number Required Message ', async ({ registerPage }) => {

        await registerPage.fillRegisterForm(

            registerFormData.passwordWithoutNumber.firstName,
            registerFormData.passwordWithoutNumber.lastName,
            registerFormData.passwordWithoutNumber.dob,
            registerFormData.passwordWithoutNumber.country,
            registerFormData.passwordWithoutNumber.postalCode,
            registerFormData.passwordWithoutNumber.houseNumber,
            registerFormData.passwordWithoutNumber.phone,
            registerFormData.passwordWithoutNumber.email,
            registerFormData.passwordWithoutNumber.password
        )

        await registerPage.verifyExpectedAddress(
            registerFormData.expectedAddress.streetName,
            registerFormData.expectedAddress.cityName,
            registerFormData.expectedAddress.stateName

        );

        await registerPage.clickRegisterButton();
        await registerPage.verifyPasswordErrorMessage(registerFormData.passwordWithoutNumber.expectedMessage);

    });


    // 15.Password Without Special Characters Required Message Validation

    test('Validate Password Without Special characters Required Message ', async ({ registerPage }) => {

        await registerPage.fillRegisterForm(

            registerFormData.passwordWithoutSpecialCharacter.firstName,
            registerFormData.passwordWithoutSpecialCharacter.lastName,
            registerFormData.passwordWithoutSpecialCharacter.dob,
            registerFormData.passwordWithoutSpecialCharacter.country,
            registerFormData.passwordWithoutSpecialCharacter.postalCode,
            registerFormData.passwordWithoutSpecialCharacter.houseNumber,
            registerFormData.passwordWithoutSpecialCharacter.phone,
            registerFormData.passwordWithoutSpecialCharacter.email,
            registerFormData.passwordWithoutSpecialCharacter.password
        )

        await registerPage.verifyExpectedAddress(
            registerFormData.expectedAddress.streetName,
            registerFormData.expectedAddress.cityName,
            registerFormData.expectedAddress.stateName

        );

        await registerPage.clickRegisterButton();
        await registerPage.verifyPasswordErrorMessage(registerFormData.passwordWithoutSpecialCharacter.expectedMessage);

    });

    // 16.Validate Password Strength Levels

    test('Verify Password Strength Levels', async ({ registerPage }) => {

        const strengthData = [
            registerFormData.expectedStrength.weak,
            registerFormData.expectedStrength.moderate,
            registerFormData.expectedStrength.strong,
            registerFormData.expectedStrength.veryStrong,
            registerFormData.expectedStrength.excellent
        ];

        for (const data of strengthData) {
            console.log('Password:', data.password);
            console.log('Expected strength:', data.expected);

            await registerPage.enterPassword(data.password);
            await registerPage.verifyPasswordStrength(data.expected);
        }
    });


    // Valid RegisterForm Submission

    test('verify Valid RegisterForm Submission', async ({ registerPage }) => {

        const uniqueEmail = `john${Date.now()}@example.com`;

        await registerPage.fillRegisterForm(

            registerFormData.validUser.firstName,
            registerFormData.validUser.lastName,
            registerFormData.validUser.dob,
            registerFormData.validUser.country,
            registerFormData.validUser.postalCode,
            registerFormData.validUser.houseNumber,
            registerFormData.validUser.phone,
            uniqueEmail,
            registerFormData.validUser.password
        )

        await registerPage.verifyExpectedAddress(
            registerFormData.expectedAddress.streetName,
            registerFormData.expectedAddress.cityName,
            registerFormData.expectedAddress.stateName

        );

        await registerPage.clickRegisterButton();
        await registerPage.verifyRegistrationSuccess();

    });


});















