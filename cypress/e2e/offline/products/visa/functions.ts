import { createVisaPv, randomNumber } from './utils'
import { createPaymentRequest, signIn } from '../../general/homePage'

let amount = randomNumber() + 100000

export function offlineVisaTest() {
    signIn('Stage', 'usernameOS', 'passwordOS')
    createVisaPv()
    createPaymentRequest(amount.toString(), '9155574578')
}
