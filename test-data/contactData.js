const contactData = {

    validUser: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        subject: 'Status of my order',
        message: 'I would like to know the status of my order #12345. Please provide an update.Its an emergency.',
        filePath: 'test-data/sample.txt'

    },

    emptyForm: {
        firstName: '',
        lastName: '',
        email: '',
        subject: 'Select a subject *',
        message: '',
        filePath: ''
    },

    emptyFirstName: {
        firstName: '',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        subject: 'Status of my order',
        message: 'I would like to know the status of my order #12345. Please provide an update.Its an emergency.',
        filePath: 'test-data/sample.txt'
    },

    emptyLastName: {
        firstName: 'John',
        lastName: '',
        email: 'john.doe@example.com',
        subject: 'Status of my order',
        message: 'I would like to know the status of my order #12345. Please provide an update.Its an emergency.',
        filePath: 'test-data/sample.txt'
    },

    emptyEmail: {
        firstName: 'John',
        lastName: 'Doe',
        email: '',
        subject: 'Status of my order',
        message: 'I would like to know the status of my order #12345. Please provide an update.Its an emergency.',
        filePath: 'test-data/sample.txt'
    },

    invalidEmail: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doeexample.com',
        subject: 'Status of my order',
        message: 'I would like to know the status of my order #12345. Please provide an update.Its an emergency.',
        filePath: 'test-data/sample.txt'
    },

    notSelectingSubject: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        subject: '',
        message: 'I would like to know the status of my order #12345. Please provide an update.Its an emergency.',
        filePath: 'test-data/sample.txt'
    },

    emptyMessage: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        subject: 'Status of my order',
        message: '',
        filePath: 'test-data/sample.txt',

        expectedError: 'Message is required'
    },

    shortMessage: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        subject: 'Status of my order',
        message: 'Short message',
        filePath: 'test-data/sample.txt',

        expectedError: 'Message must be minimal 50 characters'
    }


};

module.exports = { contactData };

