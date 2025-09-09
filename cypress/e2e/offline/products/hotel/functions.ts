import { createHotelPv, randomNumber } from './utils'
import { createPaymentRequest, signIn } from '../../general/homePage'

let amount = randomNumber() + 100000

export function offlineHotelTest() {
    signIn('Stage', 'usernameOS', 'passwordOS')
    createHotelPv()
    createPaymentRequest(amount.toString(), '9155574578')
}
