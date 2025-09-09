import { defineConfig } from 'cypress'

export default defineConfig({
    env: {
        baseUrlProduction: 'https://offline.alibaba.ir/',
        baseUrlStage: 'https://offline-sales.indraproject.ir/',
        baseUrlDev: 'http://192.168.243.66:3000/login',
    },
    chromeWebSecurity: false,
    watchForFileChanges: false,
    video: true,
    screenshotOnRunFailure: true,
    videoCompression: 32,
    e2e: {
        setupNodeEvents(on, config) {
            // implement node event listeners here
        },
    },
})
