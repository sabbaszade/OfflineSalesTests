/// <reference types="cypress" />
import 'cypress-file-upload'
import 'cypress-iframe'

export let Buffer

// Define custom Cypress commands
declare global {
    namespace Cypress {
        interface Chainable<Subject = any> {
            clearCacheIfNeeded: () => void
            terminateOnFailure: () => void
            clearBrowserCache: () => void
            sep: () => void
            ignoreImages: (url) => void
            getByTestId(selector: string): void
            getByText(tag: string, text: string): Chainable<JQuery<HTMLElement>>
            // convertImageToBase64(imagePath: string): Chainable<string>;
        }
    }
}
Cypress.Commands.add('clearCacheIfNeeded', () => {
    const clearCacheFlag = Cypress.env('clearCacheFlag')
    if (clearCacheFlag) {
        cy.clearBrowserCache()
        Cypress.env('clearCacheFlag', false)
    }
})

/// <reference types="cypress" />

// Define custom Cypress commands
Cypress.Commands.add('clearBrowserCache', () => {
    // Custom logic to clear the browser cache
    cy.window().then((win) => {
        win.localStorage.clear()
        win.sessionStorage.clear()
    })
})

// Other custom commands can be added here as well

Cypress.Commands.add('terminateOnFailure', () => {
    // Custom logic to terminate on failure
})

Cypress.Commands.add('clearBrowserCache', () => {
    // Custom logic to clear browser cache
})

Cypress.Commands.add('sep', () => {
    // Custom separator logic
})

Cypress.Commands.add('ignoreImages', (url) => {
    // Custom logic to ignore images
})

Cypress.Commands.add('getByTestId', (selector: string) => {
    return cy.get(`[data-testid=${selector}]`)
})

Cypress.Commands.add('getByText', (tag: string, text: string) => {
    return cy.get(`${tag}:contains("${text}")`)
})

// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
// declare global {
//   namespace Cypress {
//     interface Chainable {
//       login(email: string, password: string): Chainable<void>
//       drag(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       dismiss(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       visit(originalFn: CommandOriginalFn, url: string, options: Partial<VisitOptions>): Chainable<Element>
//     }
//   }
// }
