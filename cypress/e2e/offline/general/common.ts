export function checkDataStatic(dataTest, dataConf, element, index) {
    cy.get(`[data-test="${dataTest}"] ${element}`)
        .eq(index)
        .should('contain.text', dataConf)
}

export function verifyText(dataTest, expectedText) {
    cy.get(`[data-test="${dataTest}"]`, { timeout: 30000 }).should(
        'have.text',
        expectedText
    )
}

export function clickButton(dataTest, isForce = false) {
    cy.get(`[data-test="${dataTest}"]`, { timeout: 30000 })
        .first()
        .click({ force: isForce })
}
export function clickButtonPriority(dataTest, index) {
    cy.get(`[data-test="${dataTest}"]`, { timeout: 50000 })
        .eq(index)
        .should('be.visible')
        .click({ force: true })
}

export function fillField(dataTest, data) {
    cy.get(`[data-test="${dataTest}"] input`).click({ force: true }).type(data)
}
export function fillFieldText(dataTest, data) {
    cy.get(`[data-test="${dataTest}"] textarea`)
        .click({ force: true })
        .type(data)
}

export function clearAndFillField(name, data) {
    cy.get(`[name="${name}"]`).click({ force: true }).clear().type(data)
}
