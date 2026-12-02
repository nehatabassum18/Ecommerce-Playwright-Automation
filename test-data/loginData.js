const loginData = {

    validUser: {
        email: 'john.doe@example.com',
        password: 'idhndG123!'

    },

    invalidEmail: {
        email: 'abcdgmail.com',
        password: 'idhndG123!',

        expectedErrorMessage: 'Invalid email or password'

    },

    invalidPassword: {
        email: 'john.doe@example.com',
        password: '123456',

        expectedErrorMessage: 'Invalid email or password'

    },

    emptyForm: {
        email: '',
        password: '',

        expectedEmailError: 'Email is required',
        expectedPasswordError: 'Password is required'


    },

    emptyEmail: {
        email: '',
        password: 'idhndG123!',

        expectedEmailError: 'Email is required'

    },

    emptyPassword: {
        email: 'john.doe@example.com',
        password: '',

        expectedPasswordError: 'Password is required'

    },

    invalidUser: {
        email: 'abcde@gmail.com',
        password: '123456',

        expectedErrorMessage: 'Invalid email or password'

    }

};

module.exports = { loginData };




















    