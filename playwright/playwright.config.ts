import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({

    testDir: './tests',

    timeout: 30000,

    workers: 1,

    reporter: [
        ['html'],
        ['junit', {
            outputFile: 'test-results/results.xml'
        }]
    ],

    use: {

        baseURL: process.env.BASE_URL,

        headless:
            process.env.HEADLESS === 'true',

        viewport: {
            width: 1920,
            height: 1080
        },

        screenshot: 'only-on-failure',

        trace: 'retain-on-failure',

        video: 'retain-on-failure'
    }

});
