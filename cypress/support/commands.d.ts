/// <reference types="cypress" />

/// <reference types="cypress" />

declare namespace Cypress {
    interface Chainable<Subject = any> {
        clearBrowserCache: () => Chainable<void>
        clearCacheIfNeeded: () => Chainable<void>
        terminateOnFailure: () => Chainable<void>
        sep: () => Chainable<void>
        ignoreImages: (url: string) => Chainable<void>
        getByTestId(selector: string): Chainable<JQuery<HTMLElement>>
        getByText(tag: string, text: string): Chainable<JQuery<HTMLElement>>
    }
}

export {}

declare global {
    namespace Cypress {
        interface Chainable<Subject = any> {
            clearCacheIfNeeded: () => void
            terminateOnFailure: () => void
            clearBrowserCache: () => void
            sep: () => void
            ignoreImages: (url: string) => void
            getByTestId(selector: string): Chainable<JQuery<HTMLElement>>
            getByText(tag: string, text: string): Chainable<JQuery<HTMLElement>>
        }
    }
}

export {}
