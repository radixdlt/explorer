// https://docs.cypress.io/api/introduction/api.html

describe('Index search view', () => {
  it('searches for accounts by address', () => {
    cy.visit('/')
    cy.get('input').type('some_address')
    cy.get('select').select('address')
    cy.get('form').submit()
    cy.contains('Account: some_address')
  })

  it('searches for transactions by id', () => {
    cy.visit('/')
    cy.get('input').type('some_id')
    cy.get('select').select('txn-id')
    cy.get('form').submit()
    cy.contains('Transaction: some_id')
  })
})
