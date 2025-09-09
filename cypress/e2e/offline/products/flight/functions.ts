import { createIntFlightPv, createRefund } from './utils'

import {
    createCustomer,
    createPaymentRequest,
    generateRandomPhoneNumber,
    getRandomString,
    randomNumber,
    signIn,
} from '../../general/homePage'

let amount = randomNumber() + 100000

export function offlineIntFlightTest() {
    signIn('Stage', 'usernameOS', 'passwordOS')
    createCustomer(
        'Test Automation ' + getRandomString(Math.random() * 15),
        generateRandomPhoneNumber()
    )
    createIntFlightPv()
    createPaymentRequest(amount.toString(), '9155574578')
    // cy.getClipboardText().then((paymentLink) => {
    //     cy.visit(paymentLink)
    // })
    createRefund(Math.floor(amount / 2))
}

export function offlineTestProductionLogin() {
    signIn('Production', 'usernameOS', 'passwordOS')
}
