/// <reference types="cypress" />

import {
    clickButton,
    clickButtonPriority,
    fillField,
} from '../../general/common'
import { chooseProduct } from '../../general/homePage'
import { flightTestData } from '../../data/dataTestIntFlight'

export function addFlightCard(pnr, provider) {
    clickButton('order-add-flight-button')
    fillField('order-pv-add-tracking-id-input', pnr)
    fillField('order-pv-add-provider-input', provider)
    cy.contains(provider).click()
    clickButton('order-pv-submit-button')
    cy.get('.shadowCard', { timeout: 30000 })
        .contains('span', provider, { timeout: 30000 })
        .parent()
        .parent()
        .find('label:contains("شناسه رهگیری:")')
        .next('label')
        .should('have.text', pnr)
}

export function createIntFlightPv() {
    const cards = flightTestData.dataTestIntFlight.cards
    const randomIndex = Math.floor(Math.random() * cards.length)
    const randomCard = cards[randomIndex]

    clickButtonPriority('app-button', 5)

    cy.get('body').then(($body) => {
        if ($body.find('.mdi-close').length > 0) {
            cy.get('.mdi-close').click({ force: true })
        } else {
            cy.log('Close button not found, continuing...')
        }
    })
    chooseProduct('1')
    clickButton('order-continue-button')
    addFlightCard(randomCard.pnr, randomCard.provider)
}

export function createRefund(amount) {
    clickButton('flight-info-step-button', true)
    clickButtonPriority('order-detail-external-flight-pv-item', 0)
    cy.contains('span.v-btn__content', 'نهایی کردن pv', {
        timeout: 10000,
    }).click()
    clickButton('order-detail-external-flight-pv-operation-btn')
    clickButtonPriority(
        'order-detail-external-flight-pv-traveller-selectable',
        0
    )
    clickButton('order-detail-external-flight-pv-confirm-action-btn')
    clickButton('order-detail-external-flight-pv-cancel-operation')
    fillField(
        'order-detail-external-flight-pv-refund-dialog-providerPenalty-field',
        amount
    )
    fillField(
        'order-detail-external-flight-pv-refund-dialog-counterPenalty-field',
        amount
    )
    fillField(
        'order-detail-external-flight-pv-refund-dialog-extraProfit-field',
        amount
    )
    clickButton('order-detail-external-flight-pv-refund-dialog-submit-btn')
    clickButton('back-button')
    clickButton('payment-info-step-button')
    clickButton('orders-create-payment-request')
    clickButton('orders-payment-radio-button')
    fillField('orders-payment-amount-field', String(Math.floor(amount / 3)))
    clickButton('orders-new-payment-refund-submit-btn', true)
    cy.contains('span', 'در انتظار پرداخت', { timeout: 230000 }).should(
        'be.visible'
    )
    cy.get('.mdi-dots-vertical', { timeout: 15000 })
        .eq(3)
        .should('be.visible')
        .click()
    clickButton('orders-payment-refund-step-payPayment-button')
    cy.get('.v-chip__content', { timeout: 30000 })
        .contains('پرداخت شده', { timeout: 40000 })
        .should('be.visible')
}
