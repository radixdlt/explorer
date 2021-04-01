// https://docs.cypress.io/api/introduction/api.html

describe('Index search view', () => {
  it('searches for accounts by address', () => {
    cy.visit('/')
    cy.get('input').type('9S8khLHZa6FsyGo634xQo9QwLgSHGpXHHW764D5mPYBcrnfZV6RT')
    cy.get('select').select('address')
    cy.get('form').submit()
    cy.contains('Account Balance: 9S8khLHZa6FsyGo634xQo9QwLgSHGpXHHW764D5mPYBcrnfZV6RT')
    cy.contains('Recent Transactions: 9S8khLHZa6FsyGo634xQo9QwLgSHGpXHHW764D5mPYBcrnfZV6RT')
  })

  it('searches for transactions by id', () => {
    cy.visit('/')
    cy.get('input').type('deadbeefdeadbeefdeadbeefdeadbeefdeadbeefdeadbeefdeadbeefdeadbeef')
    cy.get('select').select('txn-id')
    cy.get('form').submit()
    cy.contains('Transaction: deadbeefdeadbeefdeadbeefdeadbeefdeadbeefdeadbeefdeadbeefdeadbeef')
  })
})
