import { offlineHotelTest } from './products/hotel/functions'
import {
    offlineIntFlightTest,
    offlineTestProductionLogin,
} from './products/flight/functions'
import { offlineVisaTest } from './products/visa/functions'
import { offlineInsuranceTest } from './products/insurance/functions'

beforeEach('Applicable Cases Before Each TestCase', () => {
    cy.viewport(1920, 1040)
})

describe('Offline Alibaba', () => {
    it('Create an order for Int flight and refund it', { retries: 2 }, () => {
        offlineIntFlightTest()
    })

    it('Create an order for Hotel', { retries: 3 }, () => {
        offlineHotelTest()
    })

    it('Create an order for Visa', { retries: 2 }, () => {
        offlineVisaTest()
    })
    it('Create an order for Insurance', { retries: 2 }, () => {
        offlineInsuranceTest()
    })
    // it('Login to production', { retries: 2 }, () => {
    //     offlineTestProductionLogin()
    // })
})
