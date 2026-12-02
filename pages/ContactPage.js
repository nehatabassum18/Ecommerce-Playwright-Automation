const { expect } = require('@playwright/test');

class ContactPage {

    constructor(page) {

        this.page = page;

        // -----------------------------------------
        // --------Contact Form Locators------------
        // -----------------------------------------

        // ContactTitle
        this.contactTitle = page.getByTitle('Contact Us - Practice Software Testing - Toolshop - v5.0');

        // Contact Heading
        this.contactHeading = page.getByRole('heading', { name: 'Contact' });

        // Contact Form
        this.contactForm = page.locator('form');

        // ---------------------------
        // -------Form Labels Locators----
        // --------------------------------

        // First Name Label
        this.firstNameLabel = page.getByLabel('First name');

        // Last Name Label
        this.lastNameLabel = page.getByLabel('Last name');

        // Email Label
        this.emailLabel = page.getByLabel('Email address');

        // Subject Label
        this.subjectLabel = page.getByLabel('Subject');

        // Message Label
        this.messageLabel = page.getByLabel('Message *');

        // Attachment Label
        this.attachmentLabel = page.getByLabel('Attachment');

        // -----------------------------------------
        // -------Input Fields Locators-------------
        // -----------------------------------------

        // First Name input Field
        this.firstNameInput = page.getByTestId('first-name');

        // Last Name input Field
        this.lastNameInput = page.getByTestId('last-name');

        // Email input Field
        this.emailInput = page.getByTestId('email');

        // Subject Dropdown
        this.subjectDropdown = page.getByTestId('subject');

        // Subject Dropdown Options
        this.subjectDropdownOptions = this.subjectDropdown.locator('option[value]');

        // Message Textarea Field
        this.messageTextarea = page.getByTestId('message');

        // Attach File input Field
        this.attachFileInput = page.getByTestId('attachment');

        // Attachment File Help
        this.attachmentFileHelp = page.locator('#attachmentHelp');

        // Send Button
        this.sendButton = page.getByTestId('contact-submit');


        // -----------------------------------------
        // -------Error Message Locators------------
        // -----------------------------------------

        // First Name Error Message
        this.firstNameErrorMessage = page.getByTestId('first-name-error');

        // Last Name Error Message
        this.lastNameErrorMessage = page.getByTestId('last-name-error');

        // Email Error Message
        this.emailErrorMessage = page.getByTestId('email-error');

        // Subject Error Message
        this.subjectErrorMessage = page.getByTestId('subject-error');

        // MessageTextarea Error Message
        this.messageTextareaErrorMessage = page.getByTestId('message-error');

        // AttachmentHelp Message
        this.attachmentHelpMessage = page.locator('#attachmentHelp');


        // --------------------------   
        // ---Success Message---------
        // ----------------------------

        this.successMessage = page.getByRole('alert');

    }

    // Navigate to Contact Page
    // -----------------------------------

    async goto() {
        await this.page.goto('https://practicesoftwaretesting.com/contact');
    }

    //--- Verify Contact Page Title---

    async verifyContactPageTitle() {
        await expect(this.page).toHaveTitle('Contact Us - Practice Software Testing - Toolshop - v5.0');
    }

    //--- Verify Contact Page Heading---

    async verifyContactPageHeading() {
        await expect(this.contactHeading).toBeVisible();
        await expect(this.contactHeading).toHaveText('Contact');
    }

    // Contact Form Validation Methods
    // -----------------------------------

    //--- Verify ContactForm is Visible---

    async verifyContactFormIsVisible() {
        await expect(this.contactForm).toBeVisible();
    }

    // ---Verify ContactForm Labels are Visible---

    async verifyContactFormLabelsAreVisible() {
        await expect(this.firstNameLabel).toBeVisible();
        await expect(this.lastNameLabel).toBeVisible();
        await expect(this.emailLabel).toBeVisible();
        await expect(this.subjectLabel).toBeVisible();
        await expect(this.messageLabel).toBeVisible();
        await expect(this.attachmentLabel).toBeVisible();
    }

    //---FirstNameField Validation---
    // -----------------------------------

    // Verify FirstNameField is Visible and Attributes

    async verifyFirstNameFieldIsVisible() {
        await expect(this.firstNameInput).toBeVisible();
        await expect(this.firstNameInput).toHaveAttribute('placeholder', 'Your first name *');
        await expect(this.firstNameInput).toHaveAttribute('type', 'text');
    }

    // Enter FirstName in the Input Field

    async enterFirstName(firstName) {
        await this.firstNameInput.fill(firstName);
    }

    // Verify FirstNameErrorMessage is Visible and Text

    async verifyFirstNameErrorMessage() {
        await expect(this.firstNameErrorMessage).toBeVisible();
        await expect(this.firstNameErrorMessage).toHaveText('First name is required');
    }

    // Verify FirstNameErrorMessage disappears

    async verifyFirstNameErrorIsHidden() {
        await expect(this.firstNameErrorMessage).toBeHidden();
    }

    // Clear FirstName field

    async clearFirstNameField() {
        await this.firstNameInput.clear();
    }


    // ---LastNameField Validation---
    // -----------------------------------

    // Verify LastNameField is Visible and Attributes

    async verifyLastNameFieldIsVisible() {
        await expect(this.lastNameInput).toBeVisible();
        await expect(this.lastNameInput).toHaveAttribute('placeholder', 'Your last name *');
        await expect(this.lastNameInput).toHaveAttribute('type', 'text');
    }

    // Enter LastName in the Input Field

    async enterLastName(lastName) {
        await this.lastNameInput.fill(lastName);
    }

    // Verify LastNameErrorMessage is Visible and Text

    async verifyLastNameErrorMessage() {
        await expect(this.lastNameErrorMessage).toBeVisible();
        await expect(this.lastNameErrorMessage).toHaveText('Last name is required');
    }

    // Verify LastNameErrorMessage disappears

    async verifyLastNameErrorIsHidden() {
        await expect(this.lastNameErrorMessage).toBeHidden();
    }

    // Clear LastName field

    async clearLastNameField() {
        await this.lastNameInput.clear();
    }

    // ---EmailField Validation---
    // ------------------------------

    // Verify EmailField is Visible and Attributes

    async verifyEmailFieldIsVisible() {
        await expect(this.emailInput).toBeVisible();
        await expect(this.emailInput).toHaveAttribute('placeholder', 'Your email *');
        await expect(this.emailInput).toHaveAttribute('type', 'email');
    }

    // Enter Email in the Input Field

    async enterEmail(email) {
        await this.emailInput.fill(email);
    }

    // Verify EmailErrorMessage is Visible and Text

    async verifyEmailErrorMessage() {
        await expect(this.emailErrorMessage).toBeVisible();
        await expect(this.emailErrorMessage).toHaveText('Email is required');
    }

    // Verify EmailErrorMessage disappears

    async verifyEmailErrorIsHidden() {
        await expect(this.emailErrorMessage).toBeHidden();
    }

    // Clear Email field

    async clearEmailField() {
        await this.emailInput.clear();
    }

    // ---SubjectDropdown Validation---
    // ----------------------------------

    // Verify SubjectDropdown is Visible

    async verifySubjectDropdown() {
        await expect(this.subjectDropdown).toBeVisible();
    }

    // Select Subject from Dropdown

    async selectSubject(subject) {
        await this.subjectDropdown.selectOption({label: subject});
    }

    // Verify SubjectDropdown Options count

    async verifySubjectDropdownOptionsCount() {
        await this.subjectDropdown.click();
        await expect(this.subjectDropdownOptions).toHaveCount(7);
    }

    // Verify SubjectDropdown Options Text

    async verifySubjectDropdownOptionsText() {
        await this.subjectDropdown.click();

        await expect(this.subjectDropdownOptions).toHaveText([
            'Select a subject *',
            'Customer service',
            'Webmaster',
            'Return',
            'Payments',
            'Warranty',
            'Status of my order'
        ]);
    }

    // Verify Every Subject Dropdown Option Can Be Selected

    async verifyAllSubjectOptionsCanBeSelected() {

        const subjects = [
            'Customer service',
            'Webmaster',
            'Return',
            'Payments',
            'Warranty',
            'Status of my order'
        ];

        for (const subject of subjects) {

            await this.subjectDropdown.selectOption({ label: subject });

            await expect(this.subjectDropdown.locator('option:checked'))
                .toHaveText(subject);
        }
    }

    // Verify SubjectDropdown Default Option is Selected

    async verifySubjectDropdownDefaultOption() {
        await expect(this.subjectDropdown).toHaveValue('');

        await expect(this.subjectDropdown.locator('option:checked'))
            .toHaveText('Select a subject *');
    }

    // Verify SubjectDropdown ErrorMessage is Visible and Text

    async verifySubjectDropdownErrorMessage() {
        await expect(this.subjectErrorMessage).toBeVisible();
        await expect(this.subjectErrorMessage).toHaveText('Subject is required');
    }

    // Verify SubjectDropdown ErrorMessage disappears

    async verifySubjectDropdownErrorIsHidden() {
        await expect(this.subjectErrorMessage).toBeHidden();
    }

    // ---MessageTextarea Validation---
    // ----------------------------------

    // Verify MessageTextarea is Visible and Attributes

    async verifyMessageTextareaIsVisible() {
        await expect(this.messageTextarea).toBeVisible();
        await expect(this.messageTextarea).toHaveAttribute('rows', '5');
    }

    // Enter Message in the Textarea Field

    async enterMessage(message) {
        await this.messageTextarea.fill(message);
    }

    // Verify MessageErrorMessage is Visible and Text

    async verifyMessageTextAreaErrorMessage(expectedError) {
        await expect(this.messageTextareaErrorMessage).toBeVisible();
        await expect(this.messageTextareaErrorMessage).toHaveText(expectedError);
    }

    // Verify MessageErrorMessage disappears

    async verifyMessageTextAreaErrorIsHidden() {
        await expect(this.messageTextareaErrorMessage).toBeHidden();
    }

    // Verify clearMessageField() {

    async clearMessageField() {
        await this.messageTextarea.clear();
    }

    // ---AttachmentFile Validation---
    // ----------------------------------

    // Verify AttachmentFileInput is Visible and Attributes

    async verifyAttachmentFileInputIsVisible() {
        await expect(this.attachFileInput).toBeVisible();
        await expect(this.attachFileInput).toHaveAttribute('type', 'file');
        await expect(this.attachFileInput).toHaveAttribute('accept', '.txt');
    }

    // Verify AttachmentHelpMessage is Visible and Text

    async verifyAttachmentHelpMessage() {
        await expect(this.attachmentHelpMessage).toBeVisible();
        await expect(this.attachmentHelpMessage).toHaveText('Only files with the txt extension are allowed, and files must be 0kb.');
    }

    async verifyAttachmentFileExtension() {
        await expect(this.attachmentHelpMessage.locator('strong')).toHaveText('txt');
    }

    // Verify Attachment File Can Be Uploaded

    async uploadAttachment(filePath) {
        await this.attachFileInput.setInputFiles(filePath);
    }

    // Clear UploadedAttachment File 
    async clearAttachment() {
        await this.attachFileInput.setInputFiles([]);
    }

    // ---SendButton Validation---
    // ----------------------------------

    // Verify SendButton is Visible and Attributes

    async verifySendButtonIsVisible() {
        await expect(this.sendButton).toBeVisible();
        await expect(this.sendButton).toHaveAttribute('type', 'submit');
        await expect(this.sendButton).toHaveText('Send');
    }

    // Click SendButton

    async clickSendButton() {
        await this.sendButton.click();
    }

    // Success Message Validation
    // ----------------------------------   

    // Verify SuccessMessage is Visible and Text

    async verifySuccessMessage() {
        await expect(this.successMessage).toBeVisible();
        await expect(this.successMessage).toHaveText('Thanks for your message! We will contact you shortly.');
    }

    // Fill Contact Form and Submit

    async fillContactFormAndSubmit(firstName, lastName, email, subject, message, filePath) {

        await this.enterFirstName(firstName);
        await this.enterLastName(lastName);
        await this.enterEmail(email);
        await this.selectSubject(subject);
        await this.enterMessage(message);

        if (filePath) {
            await this.uploadAttachment(filePath);
        }


        await this.clickSendButton();
    }

}

module.exports = { ContactPage };



