const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({

    testDir: './tests',

    timeout: 30 * 1000,

    expect: {
        timeout: 5000
    },

    fullyParallel: true,

    reporter: [
        ['html', { open: 'never' }],
        ['list'],
        ['allure-playwright']
    ],
    use: {

            baseURL: 'https://practicesoftwaretesting.com/',

            headed: true,

            screenshot: {
                mode: 'only-on-failure',
                fullPage: true
            },


            video: 'retain-on-failure',

            trace: 'on-first-retry',

            actionTimeout: 30000,

            navigationTimeout: 30000,

            testIdAttribute: 'data-test'
        },

        projects: [
            {
                name: 'chromium',

                use: {
                    ...devices['Desktop Chrome']
                }
            }
        ]
});