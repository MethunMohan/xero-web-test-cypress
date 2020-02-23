/// <reference types="cypress" />

export function visitXero() {
    cy.visit(Cypress.env('prod'))
}

export function login() {
    cy.get('#email').type('xero.qa@oolloo.org')
    cy.get('#password').type('xero0xero')
    cy.get('#submitButton').click()
}
