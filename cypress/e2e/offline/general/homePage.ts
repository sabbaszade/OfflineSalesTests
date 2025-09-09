import { clickButton, fillField, verifyText } from './common'

export function signIn(env, username, password) {
    console.log('clear the cache')
    Cypress.env('clearCacheFlag', true)
    cy.clearCacheIfNeeded()
    console.log('login to website')
    loadWebsite(env)
    cy.title().should('include', 'Alibaba Offline Sales')
    login(Cypress.env(username), Cypress.env(password))
    verifyText('page-title', 'لیست مراجعه کنندگان')
    cy.wait(400)
}

export function loadWebsite(env) {
    cy.visit(Cypress.env('baseUrl' + env))
}

export function login(username, password) {
    clickButton('layout-mode-toggler', true)
    fillField('login-username', username)
    fillField('login-password', password)
    clickButton('login-submit', true)
}

export function createCustomer(name, phoneNumber) {
    clickButton('customer-create-btn', true)
    fillField('customer-phone-number-input', phoneNumber)
    fillField('customer-full-name-input', name)
    clickButton('customer-create-form-button')
}
export function chooseProduct(num) {
    clickButton('order-basic-info-product-' + num, true)
}
export function fillTravellerDetails(firstName, lastName, nationalId) {
    fillField(`order-add-traveller-first-name`, firstName)
    fillField(`order-add-traveller-last-name`, lastName)
    fillField(`order-add-traveller-national-id`, nationalId)
}
export function createPaymentRequest(amount, phoneNumber) {
    clickButton('payment-info-step-button', true)
    clickButton('orders-create-payment-request', true)
    fillField('orders-receive-amount-field', amount)
    clickButton('orders-new-payment-refund-submit-btn', true)
    clickButton('payment-request-detail-new-payment-button', true)
    clickButton('orders-new-payment-method-paymentLink')
    fillField(
        'orders-new-payment-request-method-payment-link-amount-field',
        String(Math.floor(amount / 2))
    )
    fillField('payment-request-link-phone-number-input', phoneNumber)
    clickButton('orders-new-payment-method-submitPaymentMethod-btn')
    cy.contains('span', 'در انتظار پرداخت', { timeout: 30000 }).should(
        'be.visible'
    )
    clickButton('payment-request-detail-new-payment-button', true)
    clickButton('orders-new-payment-method-cashPayment')
    cy.get('[data-test="orders-new-payment-request-method-cash-amount-field"]')
        .click({ force: true })
        .clear()
        .type(String(Math.floor(amount / 3)), { delay: 100 })
    clickButton('orders-new-payment-method-submitPaymentMethod-btn')
    cy.wait(2000)
    cy.contains('span', 'منتظر تایید', { timeout: 230000 }).should('be.visible')
    cy.get(
        ':nth-child(2) > .w-\\[300px\\] > .min-w-\\[27px\\] > .mdi-dots-vertical',
        { timeout: 15000 }
    )
        .then((elements) => {
            console.log('Found elements:', elements)
        })
        .should('be.visible')
        .click()

    clickButton('payment-request-detail-accept-button')
    cy.get('.v-chip__content', { timeout: 30000 })
        .contains('پرداخت شده', { timeout: 40000 })
        .should('be.visible')
}

export function getRandomString(length) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    let result = ''
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length)
        result += characters.charAt(randomIndex)
    }
    return result
}

export function generateRandomPhoneNumber() {
    return (
        '9' +
        Array.from({ length: 9 }, () => Math.floor(Math.random() * 10)).join('')
    )
}
export function randomNumber() {
    return Math.round(Math.random() * 10000000000)
}

export const selectRandomItem = (headerSelector, itemSelector) => {
    cy.get(headerSelector, { timeout: 7000 }).click()
    cy.get(itemSelector, { timeout: 7000 }).then((elements) => {
        const randomIndex = Math.floor(Math.random() * elements.length)
        cy.wrap(elements[randomIndex]).click()
    })
}

export function closeModalIfExists() {
    cy.get('body').then(($body) => {
        if ($body.find('.mdi-close').length > 0) {
            cy.get('.mdi-close').click({ force: true })
        } else {
            cy.log('Close button not found, continuing...')
        }
    })
}
