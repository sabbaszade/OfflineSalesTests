import { createInsurancePv, randomNumber } from './utils'
import { createPaymentRequest, signIn } from '../../general/homePage'

let amount = randomNumber() + 100000

export function offlineInsuranceTest() {
    signIn('Stage', 'usernameOS', 'passwordOS')
    createInsurancePv()
    createPaymentRequest(amount.toString(), '9155574578')
}
