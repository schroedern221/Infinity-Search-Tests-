import { defineConfig } from '@playwright/test';

const headless =
    process.env.HEADLESS !== 'false';

export default defineConfig({

    testDir: './tests',

    timeout: 30000,

    reporter: [
        ['html'],
        ['junit', {
            outputFile: 'test-results/results.xml'
        }]
    ],

    use: {

        baseURL: 'http://localhost:3000',

        headless,

        viewport: {
            width: 1920,
            height: 1080
        },

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'retain-on-failure'
    }
});