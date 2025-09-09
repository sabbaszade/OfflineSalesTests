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

export function createVisaPv() {
    const number = generateDigitNumber(2)
    const number2 = generateDigitNumber(1)

    const descriptions = [
        'Valid for a 90-day stay with multiple entries allowed.',
        'Suitable for tourism and short business trips.',
        'Issued for a single entry with a 30-day validity.',
        'Long-term visa allowing for stays of up to 1 year.',
        'Visa waiver program participant for eligible countries.',
        'Offers expedited processing for frequent travelers.',
        'Permits temporary residence for educational purposes.',
    ]

    const randomDescription =
        descriptions[Math.floor(Math.random() * descriptions.length)]

    clickButtonPriority('app-button', 5)
    chooseProduct('5')
    closeModalIfExists()

    clickButton('order-continue-button')
    clickButton('order-visa-new-item-btn', true)
    Cypress.on('uncaught:exception', (err, runnable) => {
        if (
            err.message.includes(
                'ResizeObserver loop completed with undelivered notifications'
            )
        ) {
            return false
        }
    })

    clickButtonPriority('order-visa-pv-header-provider', 0)

    cy.get('.v-list-item-title').then(($items) => {
        // Ensure there are items in the list
        if ($items.length > 0) {
            const randomIndex = Math.floor(Math.random() * $items.length)

            cy.wrap($items[randomIndex]).click()
        } else {
            throw new Error('No items found in the list')
        }
    })

    cy.get('#appinputissueDate').click({ force: true })
    cy.contains('button', 'Select', { timeout: 7000 }).click()
    selectRandomItem(
        '[data-test="order-visa-pv-header-destination"]',
        '.v-list-item__content .v-list-item-title'
    )
    selectRandomItem(
        '[data-test="order-visa-pv-header-type"]',
        '.v-list-item__content .v-list-item-title'
    )
    selectRandomItem(
        '[data-test="order-visa-pv-header-priority"]',
        '.v-list-item__content .v-list-item-title'
    )

    fillField('order-visa-pv-header-length-of-residence', number.toString())

    selectRandomItem(
        '[data-test="order-visa-pv-header-purpose"]',
        '.v-list-item__content .v-list-item-title'
    )
    fillField('order-visa-pv-header-expirartion', number2.toString())
    fillFieldText('order-visa-pv-header-description', randomDescription)

    cy.get('.add-product-placeholder > .flex').click()
    fillTravellerDetails('sanaz', 'abbaszadeh', '0920085873')
    clickButton('order-add-traveller')

    cy.get('.justify-between > .flex > .v-btn--elevated').click()
    cy.contains('span', 'اطلاعات خدمات ویزا', { timeout: 7000 }).should(
        'be.visible'
    )
}
