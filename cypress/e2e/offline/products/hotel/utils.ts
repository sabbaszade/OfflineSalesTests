/// <reference types="cypress" />
import {
    clickButton,
    clickButtonPriority,
    fillField,
    fillFieldText,
} from '../../general/common'
import { chooseProduct, fillTravellerDetails } from '../../general/homePage'
import { hotelTestData } from '../../data/dataTestHotel'

export function getRandomCityWithHotel() {
    const citiesWithHotels = hotelTestData.citiesWithHotels
    const randomCityIndex = Math.floor(Math.random() * citiesWithHotels.length)
    const selectedCity = citiesWithHotels[randomCityIndex]

    const randomHotelIndex = Math.floor(
        Math.random() * selectedCity.hotels.length
    )
    const selectedHotel = selectedCity.hotels[randomHotelIndex]

    return {
        city: selectedCity.city,
        hotel: selectedHotel,
    }
}

export function randomNumber() {
    return Math.round(Math.random() * 10000000000)
}

export function generateDigitNumber(n) {
    let number = ''
    for (let i = 0; i < n; i++) {
        number += Math.floor(Math.random() * 10) // Append a random digit (0-9)
    }
    return number
}

export function createHotelPv() {
    const number = generateDigitNumber(20)
    const buyPrice = generateDigitNumber(9)
    const sellPrice = generateDigitNumber(10)
    const randomCityAndHotel = getRandomCityWithHotel()
    const city = randomCityAndHotel.city
    const hotel = randomCityAndHotel.hotel
    const descriptions = [
        'Spacious room with a beautiful view of the city.',
        'Cozy room with modern amenities and a king-size bed.',
        'Luxurious suite with a private balcony and ocean view.',
        'Comfortable room ideal for business travelers, featuring a work desk and fast Wi-Fi.',
        'Room with garden view and direct access to the pool.',
        'Elegant room with contemporary decor and a large bathroom.',
        'Charming room with antique furniture and a fireplace.',
    ]

    const randomDescription =
        descriptions[Math.floor(Math.random() * descriptions.length)]

    clickButtonPriority('app-button', 5)
    chooseProduct('3')

    cy.get('body').then(($body) => {
        if ($body.find('.mdi-close').length > 0) {
            // Element exists, perform click action
            cy.get('.mdi-close').click({ force: true })
        } else {
            // Element doesn't exist, continue with the test without clicking
            cy.log('Close button not found, continuing...')
        }
    })

    clickButton('order-continue-button')
    clickButton('orders-hotel-new-item', true)
    Cypress.on('uncaught:exception', (err, runnable) => {
        if (
            err.message.includes(
                'ResizeObserver loop completed with undelivered notifications'
            )
        ) {
            return false
        }
    })

    clickButtonPriority('order-hotel-pv-add-provider-input', 0)
    cy.get('.v-list-item-title').then(($items) => {
        // Ensure there are items in the list
        if ($items.length > 0) {
            const randomIndex = Math.floor(Math.random() * $items.length)

            cy.wrap($items[randomIndex]).click()
        } else {
            throw new Error('No items found in the list')
        }
    })

    fillField('order-hotel-add-tracking-id', number.toString())
    cy.get('#appinputissueDate').click({ force: true })
    cy.contains('button', 'Select', { timeout: 7000 }).click()
    fillField('order-hotel-pv-add-city-input', city.toString())
    cy.contains(city, { timeout: 20000 }).click()
    fillField('order-hotel-pv-add-hotel-input', hotel.toString())
    cy.contains(hotel, { timeout: 30000 }).click()
    cy.get('#appinputcontentcheckinDate').click()
    cy.contains('button', 'تایید', { timeout: 7000 }).click()
    cy.get('#appinputcontentcheckoutDate').click()
    cy.get('input[type="tel"][maxlength="2"]').eq(0).type('23')
    cy.contains('button', 'تایید', { timeout: 7000 }).click()
    cy.get('[data-test="order-hotel-pv-room-type"]', { timeout: 7000 }).click()
    cy.get('.v-list-item__content .v-list-item-title', { timeout: 7000 }).then(
        (elements) => {
            const randomIndex = Math.floor(Math.random() * elements.length)
            cy.wrap(elements[randomIndex]).click()
        }
    )
    clickButton('order-hotel-pv-meal-type', true)
    cy.get('.v-list-item').then(($options) => {
        const randomIndex = Math.floor(Math.random() * $options.length)
        cy.wrap($options[randomIndex]).click({ force: true })
    })
    clickButton('order-hotel-room-extra-services', true)
    cy.contains('گل آرایی', { timeout: 7000 }).click()
    clickButton('order-hotel-details-description')
    fillFieldText('order-hotel-details-description', randomDescription)
    clickButton('order-add-financial-row')
    fillField('order-financial-buy-price', buyPrice)
    cy.get('[data-test="order-hotel-financial-room-or-service"]', {
        timeout: 7000,
    })
        .should('be.visible')
        .click()
    cy.contains('همه', { timeout: 7000 }).click()

    clickButton('order-financial-buy-exchange-rate')
    fillField('order-financial-sell-price', sellPrice)
    cy.get('.add-product-placeholder > .flex').click()
    fillTravellerDetails('sanaz', 'abbaszadeh', '0920085873')
    clickButton('order-add-traveller')
    cy.get('[data-test="order-pv-submit-button"]', { timeout: 7000 }).click()
    cy.contains('span', 'اطلاعات هتل خارجی', { timeout: 6000 }).should(
        'be.visible'
    )
}
