// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('createCart', () => {
  return cy.request('POST', '/cart');
});

Cypress.Commands.add('getCart', (cartId) => {
  return cy.request({
    method: 'GET',
    url: `/cart/${cartId}`,
    failOnStatusCode: false
  });
});

Cypress.Commands.add('addItem', (cartId, body) => {
  return cy.request({
    method: 'POST',
    url: `/cart/${cartId}/items`,
    body: body,
    failOnStatusCode: false
  });
});

Cypress.Commands.add('deleteItem', (cartId, itemId) => {
  return cy.request({
    method: 'DELETE',
    url: `/cart/${cartId}/items/${itemId}`,
    failOnStatusCode: false
  });
});

Cypress.Commands.add('applyDiscount', (cartId, body) => {
  return cy.request({
    method: 'POST',
    url: `/cart/${cartId}/discount`,
    body: body,
    failOnStatusCode: false
  });
});

Cypress.Commands.add('healthCheck', () => {
  cy.request('GET', `/health`).then((res) => {
    expect(res.status).to.eq(200);
  })
});