const { test, expect } = require('../fixtures/test-fixtures');
const { contactData } = require('../test-data/contactData');

test.describe('Contact Page Tests', () => {

    // Open Contact Page before each test
    test.beforeEach(async ({ contactPage }) => {

        await contactPage.goto();

    });

    // -------------------------
    // ------Page Title---------
    // -------------------------

    test('Verify Contact Page Title', async ({ contactPage }) => {

        await contactPage.verifyContactPageTitle();

    });

    // -------------------------
    // ------Page Heading-------
    // -------------------------    

    test('Verify Contact Page Heading', async ({ contactPage }) => {

        await contactPage.verifyContactPageHeading();

    });

    // --------------------------------
    // -----Contact Form Validation----
    // --------------------------------

    // ----Verify Contact Form is Visible---

    test('Verify Contact Form is Visible', async ({ contactPage }) => {

        await contactPage.verifyContactFormIsVisible();

    });

    // ----Verify Contact Form Labels are Visible---
    // ----------------------------------------------

    test('Verify Contact Form Labels are Visible', async ({ contactPage }) => {

        await contactPage.verifyContactFormLabelsAreVisible();

    });

    // ---FirstNameField Validation---
    // -----------------------------------

    // Verify FirstNameField is Visible and Attributes


    test('Verify First Name Field is Visible and has Attributes', async ({ contactPage }) => {

        await contactPage.verifyFirstNameFieldIsVisible();

    });

    //-- FirstNameField accept valid Name

    test('Verify First Name Field accepts valid Name', async ({ contactPage }) => {

        await contactPage.enterFirstName(contactData.validUser.firstName);

        await expect(contactPage.firstNameInput).toHaveValue(contactData.validUser.firstName);

    });

    // ---LastNameField Validation---
    // ------------------------------

    // Verify LastNameField is Visible and Attributes

    test('Verify Last Name Field is Visible and has Attributes', async ({ contactPage }) => {

        await contactPage.verifyLastNameFieldIsVisible();

    });

    // ---LastNameField Accept Valid Name ---

    test('Verify Last Name Field accepts valid Name', async ({ contactPage }) => {

        await contactPage.enterLastName(contactData.validUser.lastName);

        await expect(contactPage.lastNameInput).toHaveValue(contactData.validUser.lastName);

    });

    // ---EmailField Validation---
    // ------------------------------

    // Verify EmailField is Visible and Attributes

    test('Verify Email Field is Visible and has Attributes', async ({ contactPage }) => {

        await contactPage.verifyEmailFieldIsVisible();

    });

    // -- EmailField Accept Valid Email ---

    test('Verify Email Field accepts valid Email', async ({ contactPage }) => {

        await contactPage.enterEmail(contactData.validUser.email);

        await expect(contactPage.emailInput).toHaveValue(contactData.validUser.email);

    });

    // ---SubjectDropdown Validation---
    // ----------------------------------

    // Verify SubjectDropdown is Visible and its accepts valid Subject

    test('Verify Subject Dropdown is Visible and accepts valid Subject', async ({ contactPage }) => {

        await contactPage.verifySubjectDropdown();

        await contactPage.selectSubject(contactData.validUser.subject);

        await expect(contactPage.subjectDropdown.locator('option:checked'))
            .toHaveText('Status of my order');

    });

    // Verify SubjectDropdown Options count

    test('Verify Subject Dropdown Options count', async ({ contactPage }) => {

        await contactPage.verifySubjectDropdownOptionsCount();

    });

    // Verify SubjectDropdown Options Text

    test('Verify Subject Dropdown Options Text', async ({ contactPage }) => {

        await contactPage.verifySubjectDropdownOptionsText();

    });

    // Verify Every Subject Dropdown Option Can Be Selected

    test('Verify Every Subject Dropdown Option Can Be Selected', async ({ contactPage }) => {

        await contactPage.verifyAllSubjectOptionsCanBeSelected();

    });

    // Verify SubjectDropdown Default Option 

    test('Verify Subject Dropdown Default Option', async ({ contactPage }) => {

        await contactPage.verifySubjectDropdownDefaultOption();

    });

    // ---MessageTextarea Validation---
    // ----------------------------------

    // Verify MessageTextarea is Visible and Attributes

    test('Verify Message Textarea is Visible and has Attributes', async ({ contactPage }) => {

        await contactPage.verifyMessageTextareaIsVisible();

    });

    //  Message  Textarea  accept  Valid  Message

    test('Verify Message Textarea accepts valid Message', async ({ contactPage }) => {

        await contactPage.enterMessage(contactData.validUser.message);

        await expect(contactPage.messageTextarea).toHaveValue(contactData.validUser.message);

    });

    // ---AttachmentFile Validation---
    // ----------------------------------

    // Verify AttachmentFileInput is Visible and Attributes

    test('Verify Attachment File Input is Visible and has Attributes', async ({ contactPage }) => {

        await contactPage.verifyAttachmentFileInputIsVisible();

    });

    // Verify AttachmentHelpMessage is Visible and Text

    test('Verify Attachment Help Message is Visible and has Text', async ({ contactPage }) => {

        await contactPage.verifyAttachmentHelpMessage();

    });

    // Verify Attachment File Extension

    test('Verify Attachment File Extension', async ({ contactPage }) => {

        await contactPage.verifyAttachmentFileExtension();

    });

    // Verify Attachment File Can Be Uploaded

    test('Verify Attachment File Can Be Uploaded', async ({ contactPage }) => {

        await contactPage.uploadAttachment(contactData.validUser.filePath);

        await expect(contactPage.attachFileInput).toHaveValue(/sample\.txt$/);

    });

    // Verify Uploaded Attachment File Can Be Cleared

    test('Verify Uploaded Attachment File Can Be Cleared', async ({ contactPage }) => {

        await contactPage.uploadAttachment(contactData.validUser.filePath);

        await contactPage.clearAttachment();

        await expect(contactPage.attachFileInput).toHaveValue('');

    });

    // ---SendButton Validation---
    // ----------------------------------

    // Verify SendButton is Visible and Attributes

    test('Verify SendButton is Visible and Attributes', async ({ contactPage }) => {

        await contactPage.verifySendButtonIsVisible();

    });

    // ---------------------------
    //  Error Message Required Validation 
    //  ------------------------------

    // 1.FirstName Field Error Message Validation

    test('Validate First Name field is Required', async ({ contactPage }) => {

        await contactPage.fillContactFormAndSubmit(

            contactData.emptyFirstName.firstName,
            contactData.emptyFirstName.lastName,
            contactData.emptyFirstName.email,
            contactData.emptyFirstName.subject,
            contactData.emptyFirstName.message,
            contactData.emptyFirstName.filePath,

        );

        await contactPage.verifyFirstNameErrorMessage();

    });

    // 2.LastName Field Error Message Validation

    test('Validate Last Name field Required Message', async ({ contactPage }) => {

        await contactPage.fillContactFormAndSubmit(

            contactData.emptyLastName.firstName,
            contactData.emptyLastName.lastName,
            contactData.emptyLastName.email,
            contactData.emptyLastName.subject,
            contactData.emptyLastName.message,
            contactData.emptyLastName.filePath,

        );

        await contactPage.verifyLastNameErrorMessage();

    });

    // 3.Email Field Error Message Validation

    test('Validate Email field Required Message', async ({ contactPage }) => {

        await contactPage.fillContactFormAndSubmit(

            contactData.emptyEmail.firstName,
            contactData.emptyEmail.lastName,
            contactData.emptyEmail.email,
            contactData.emptyEmail.subject,
            contactData.emptyEmail.message,
            contactData.emptyEmail.filePath,

        );


        await contactPage.verifyEmailErrorMessage();

    });


    // 4.Subject Error Message Validation

    test('Verify Subject Field Required Message', async ({ contactPage }) => {


        await contactPage.enterFirstName(contactData.validUser.firstName);
        await contactPage.enterLastName(contactData.validUser.lastName);
        await contactPage.enterEmail(contactData.validUser.email);
        await contactPage.enterMessage(contactData.validUser.message);

        await contactPage.clickSendButton();

        await contactPage.verifySubjectDropdownErrorMessage();

    });

    // 5.MessageTextArea Error Message Validation

    test('Validate MessageTextArea is Required', async ({ contactPage }) => {

        await contactPage.fillContactFormAndSubmit(

            contactData.emptyMessage.firstName,
            contactData.emptyMessage.lastName,
            contactData.emptyMessage.email,
            contactData.emptyMessage.subject,
            contactData.emptyMessage.message,
            contactData.emptyMessage.filePath,

        );

        await contactPage.verifyMessageTextAreaErrorMessage(contactData.emptyMessage.expectedError);

    });

    // 6.MessageTextArea ShortError Message Validation

    test('Validate MessageTextArea ShortErro Message is Required', async ({ contactPage }) => {

        await contactPage.fillContactFormAndSubmit(

            contactData.shortMessage.firstName,
            contactData.shortMessage.lastName,
            contactData.shortMessage.email,
            contactData.shortMessage.subject,
            contactData.shortMessage.message,
            contactData.shortMessage.filePath,

        );

        await contactPage.verifyMessageTextAreaErrorMessage(contactData.shortMessage.expectedError);

    });

    // --------------------------------------------------
    // Error Message Disappears After Entering Valid Data
    // ----------------------------------------------------


    // 1.Verify First Name Error Message Disappears After Entering Valid Data

    test('Verify First Name Error Message Disappears After Entering Valid First Name', async ({ contactPage }) => {

        // Submit form with empty First Name
        await contactPage.clearFirstNameField();

        await contactPage.clickSendButton();

        // Verify error message appears
        await contactPage.verifyFirstNameErrorMessage();

        // Enter valid First Name
        await contactPage.enterFirstName('John');

        // Verify error message disappears
        await contactPage.verifyFirstNameErrorIsHidden();

    });

    // 2.Verify Last Name Error Message Disappears After Entering Valid Last Name

    test('Verify Last Name Error Message Disappears After Entering Valid Last Name', async ({ contactPage }) => {

        await contactPage.clearLastNameField();

        await contactPage.clickSendButton();

        await contactPage.verifyLastNameErrorMessage();

        await contactPage.enterLastName('Doe');

        await contactPage.verifyLastNameErrorIsHidden();

    });

    // 3.Verify Email Error Message Disappears After Entering Valid Email

    test('Verify Email Error Message Disappears After Entering Valid Email', async ({ contactPage }) => {

        await contactPage.clearEmailField();

        await contactPage.clickSendButton();

        await contactPage.verifyEmailErrorMessage();

        await contactPage.enterEmail('john.doe@example.com');

        await contactPage.verifyEmailErrorIsHidden();

    });

    // 4.Verify Subject Error Message Disappears After Selecting Valid Subject

    test('Verify Subject Error Message Disappears After Selecting Valid Subject', async ({ contactPage }) => {

        await contactPage.clickSendButton();

        await contactPage.verifySubjectDropdownErrorMessage();

        await contactPage.selectSubject('Status of my order');

        await contactPage.verifySubjectDropdownErrorIsHidden();

    });

    // 5.Verify Message TextArea Error Message Disappears After Entering Valid Message

    test('Verify Message TextArea Error Message Disappears After Entering Valid Message', async ({ contactPage }) => {

        await contactPage.clearMessageField();

        await contactPage.clickSendButton();

        await contactPage.verifyMessageTextAreaErrorMessage(contactData.emptyMessage.expectedError);


        await contactPage.enterMessage(contactData.validUser.message);

        await contactPage.clickSendButton();


        await contactPage.verifyMessageTextAreaErrorIsHidden();

    });

    // 6.Verify Message TextArea Short Error Message Disappears After Entering Valid Message

    test('Verify Message TextArea Short Error Message Disappears After Entering Valid Message', async ({ contactPage }) => {

        await contactPage.enterMessage(contactData.shortMessage.message);

        await contactPage.clickSendButton();

        await contactPage.verifyMessageTextAreaErrorMessage(contactData.shortMessage.expectedError);


        await contactPage.enterMessage(contactData.validUser.message);

        await contactPage.clickSendButton();


        await contactPage.verifyMessageTextAreaErrorIsHidden();

    });

    // -------------------------------------
    // Valid ContactForm Submission
    // -------------------------------------

    test('Verify Valid ContactForm Submission', async ({ contactPage }) => {

        await contactPage.fillContactFormAndSubmit(

            contactData.validUser.firstName,
            contactData.validUser.lastName,
            contactData.validUser.email,
            contactData.validUser.subject,
            contactData.validUser.message,
            contactData.validUser.filePath,
        );

        await contactPage.verifySuccessMessage();



    });













});















