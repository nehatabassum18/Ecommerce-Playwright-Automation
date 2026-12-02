const registerFormData = {

    validUser: {
        firstName: 'John',
        lastName: 'Doe',
        dob: '1990-01-01',
        country: 'IN',
        postalCode: '12345',
        houseNumber: '123',
        phone: '1234567890',
        email: 'john.doe@example.com',
        password: 'idhndG123!'

    },

    emptyForm: {
        firstName: '',
        lastName: '',
        dob: '',
        postalCode: '',
        houseNumber: '',
        phone: '',
        email: '',
        password: ''
    },

    emptyFirstName: {
        firstName: '',
        lastName: 'Doe',
        dob: '1990-01-01',
        country: 'IN',
        postalCode: '12345',
        houseNumber: '123',
        phone: '1234567890',
        email: 'john.doe@example.com',
        password: 'idhndG123!'
    },

    emptyLastName: {
        firstName: 'John',
        lastName: '',
        dob: '1990-01-01',
        country: 'IN',
        postalCode: '12345',
        houseNumber: '123',
        phone: '1234567890',
        email: 'john.doe@example.com',
        password: 'idhndG123!'
    },

    emptyDob: {
        firstName: 'John',
        lastName: 'Doe',
        dob: '',
        country: 'IN',
        postalCode: '12345',
        houseNumber: '123',
        phone: '1234567890',
        email: 'john.doe@example.com',
        password: 'idhndG123!'
    },

    emptyCountry: {
        firstName: 'John',
        lastName: 'Doe',
        dob: '1990-01-01',
        country: '',
        postalCode: '12345',
        houseNumber: '123',
        phone: '1234567890',
        email: 'john.doe@example.com',
        password: 'idhndG123!'


    },

    emptyPostalCode: {
        firstName: 'John',
        lastName: 'Doe',
        dob: '1990-01-01',
        country: 'IN',
        postalCode: '',
        houseNumber: '123',
        phone: '1234567890',
        email: 'john.doe@example.com',
        password: 'idhndG123!'
    },

    emptyHouseNumber: {
        firstName: 'John',
        lastName: 'Doe',
        dob: '1990-01-01',
        country: 'IN',
        postalCode: '12345',
        houseNumber: '',
        phone: '1234567890',
        email: 'john.doe@example.com',
        password: 'idhndG123!'
    },

    emptyPhone: {
        firstName: 'John',
        lastName: 'Doe',
        dob: '1990-01-01',
        country: 'IN',
        postalCode: '12345',
        houseNumber: '123',
        phone: '',
        email: 'john.doe@example.com',
        password: 'idhndG123!'
    },

    emptyEmail: {
        firstName: 'John',
        lastName: 'Doe',
        dob: '1990-01-01',
        country: 'IN',
        postalCode: '12345',
        houseNumber: '123',
        phone: '1234567890',
        email: '',
        password: 'idhndG123!',

        expectedError: 'Email is required'
    },


    invalidEmail: {
        firstName: 'John',
        lastName: 'Doe',
        dob: '1990-01-01',
        country: 'IN',
        postalCode: '12345',
        houseNumber: '123',
        phone: '1234567890',
        email: 'johngamil.com',
        password: 'idhndG123!',

        expectedError: 'Email format is invalid'
    },

    emptyPassword: {
        firstName: 'John',
        lastName: 'Doe',
        dob: '1990-01-01',
        country: 'IN',
        postalCode: '12345',
        houseNumber: '123',
        phone: '1234567890',
        email: 'john.doe@example.com',
        password: '',
        expectedMessage: [
            'Password is required',
            'Password must be minimal 6 characters long.',
            'Password can not include invalid characters.'
        ]
    },

    shortPassword: {
        firstName: 'John',
        lastName: 'Doe',
        dob: '1990-01-01',
        country: 'IN',
        postalCode: '12345',
        houseNumber: '123',
        phone: '1234567890',
        email: 'john.doe@example.com',
        password: 'Pas@1',
        expectedMessage: ['Password must be minimal 6 characters long.']
    },

    passwordWithoutUppercase: {
        firstName: 'John',
        lastName: 'Doe',
        dob: '1990-01-01',
        country: 'IN',
        postalCode: '12345',
        houseNumber: '123',
        phone: '1234567890',
        email: 'john.doe@example.com',
        password: 'idhnd123!',
        expectedMessage: 'Password can not include invalid characters.'
    },

    passwordWithoutLowercase: {
        firstName: 'John',
        lastName: 'Doe',
        dob: '1990-01-01',
        country: 'IN',
        postalCode: '12345',
        houseNumber: '123',
        phone: '1234567890',
        email: 'john.doe@example.com',
        password: 'BHGTYG123!',
        expectedMessage: 'Password can not include invalid characters.'
    },

    passwordWithoutNumber: {
        firstName: 'John',
        lastName: 'Doe',
        dob: '1990-01-01',
        country: 'IN',
        postalCode: '12345',
        houseNumber: '123',
        phone: '1234567890',
        email: 'john.doe@example.com',
        password: 'hgdytaWSDX!',
        expectedMessage: 'Password can not include invalid characters.'
    },

    passwordWithoutSpecialCharacter: {
        firstName: 'John',
        lastName: 'Doe',
        dob: '1990-01-01',
        country: 'IN',
        postalCode: '12345',
        houseNumber: '123',
        phone: '1234567890',
        email: 'john.doe@example.com',
        password: 'Password123',
        expectedMessage: 'Password can not include invalid characters.'

    },

    expectedStrength: {
        weak: {
            password: 'john',
            expected: 'Weak'
        },
        moderate: {
            password: 'John123',
            expected: 'Moderate'
        },
        strong: {
            password: 'John@12345',
            expected: 'Strong'
        },
        veryStrong: {
            password: 'John@12345Ab',
            expected: 'Very Strong'
        },
        excellent: {
            password: 'John@12345Ab#',
            expected: 'Excellent'
        }
    },

    validAddress: {
        country: 'IN',
        postalCode: '12345',
        houseNumber: '123'
    },


    emptyPostalCode: {
        country: 'IN',
        postalCode: '',
        houseNumber: '123'
    },

    emptyHouseNumber: {
        country: 'IN',
        postalCode: '500001',
        houseNumber: ''
    },


    expectedAddress: {
        streetName: 'Eldon Circle',
        cityName: 'Elisaborough',
        stateName: 'Alabama'
    },

    expectedEmptyAddress: {
        streetName: '',
        cityName: '',
        stateName: ''
    },

    manualAddress: {
        streetName: 'MG Road',
        cityName: 'Hyderabad',
        stateName: 'Telangana'
    },
};

module.exports = { registerFormData };