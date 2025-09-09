/// <reference types="cypress" />
import {
    clickButton,
    clickButtonPriority,
    fillField,
    fillFieldText,
} from '../../general/common'
import {
    chooseProduct,
    closeModalIfExists,
    fillTravellerDetails,
    selectRandomItem,
} from '../../general/homePage'

export function generateDigitNumber(n) {
    let number = ''
    for (let i = 0; i < n; i++) {
        number += Math.floor(Math.random() * 10) // Append a random digit (0-9)
    }
    return number
}
export function randomNumber() {
    return Math.round(Math.random() * 10000000000)
}

export function createInsurancePv() {
    const number = generateDigitNumber(6)
    const number2 = generateDigitNumber(7)

    const descriptions = [
        'Covers medical expenses and emergency evacuations while traveling abroad.',
        'Protection against trip cancellations, delays, and lost luggage.',
        'Comprehensive travel insurance with 24/7 assistance and support.',
        'Includes coverage for flight interruptions and unexpected hotel stays.',
        'Travel insurance that covers adventure sports and activities.',
        'Offers reimbursement for trip interruptions due to unforeseen circumstances.',
        'Provides coverage for lost or stolen travel documents and personal belongings.',
    ]

    const randomDescription =
        descriptions[Math.floor(Math.random() * descriptions.length)]

    clickButtonPriority('app-button', 5)
    chooseProduct('6')
    closeModalIfExists()

    clickButton('order-continue-button')
    clickButton('order-insurance-new-item-btn', true)
    Cypress.on('uncaught:exception', (err, runnable) => {
        if (
            err.message.includes(
                'ResizeObserver loop completed with undelivered notifications'
            )
        ) {
            return false
        }
    })

    fillField('order-insurance-pv-header-order-number', number.toString())
    cy.get('#appinputissueDate').click({ force: true })
    cy.contains('button', 'Select', { timeout: 7000 }).click()
    selectRandomItem(
        '[data-test="order-insurance-pv-header-destination"]',
        '.v-list-item__content .v-list-item-title'
    )

    fillFieldText('order-insurance-pv-header-description', randomDescription)

    cy.get('.add-product-placeholder > .flex').click()
    fillTravellerDetails('sanaz', 'abbaszadeh', '0920085873')
    cy.get('input[aria-describedby="شماره بیمه-messages"]').type(
        number2.toString()
    )
    clickButton('order-add-traveller')

    cy.get('.justify-between > .flex > .v-btn--elevated').click()
    cy.contains('span', 'اطلاعات بیمه مسافرتی', { timeout: 7000 }).should(
        'be.visible'
    )
}
