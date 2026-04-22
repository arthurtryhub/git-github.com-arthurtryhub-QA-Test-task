describe('Cart API - Negative cases', () => {
let cartId = 'non-existing-cart-id';
let emptyName = {
      name: '',
      price: 1,
      quantity: 2,
      id: null
    };

let emptyPrice = {
    name: 'Test Product',
    price: null,
    quantity: 2,
    id: null
};

let emptyQuantity = {
    name: 'Test Product',
    price: 1,
    quantity: null,
    id: null
};

    beforeEach(() => {
        cy.healthCheck();
    });

  it('Get non-existing cart', () => {
    cy.getCart(cartId, { failOnStatusCode: false }).then((res) => {
      expect(res.status).to.eq(404);
    });
  });

   it('Add item to invalid Cart', () => {
     cy.addItem(cartId, emptyName, { failOnStatusCode: false }).then((resp) => {
        expect(resp.status).to.be.eq(404);
      });
    });

  it('Add Item with empty Price & Name & Quantity ', () => {
    cy.createCart().then((cartRes) => {
      cartId = cartRes.body.cartId;
        cy.addItem(cartId, emptyName, { failOnStatusCode: false }).then((resp) => {
        expect(resp.status).to.be.oneOf([400, 404])
      });
        cy.addItem(cartId, emptyPrice, { failOnStatusCode: false }).then((resp) => {
        expect(resp.status).to.be.oneOf([400, 404])
      });
      cy.addItem(cartId, emptyQuantity, { failOnStatusCode: false }).then((resp) => {
        expect(resp.status).to.be.oneOf([400, 404]);
      });

    });
  });

  it('Add item with negative quantity & price', () => {
    cy.createCart().then((cartRes) => {
        const cartId = cartRes.body.cartId;
        emptyQuantity.quantity = -5;
        emptyPrice.price = -10;
         cy.addItem(cartId, emptyPrice, { failOnStatusCode: false }).then((resp) => {
        expect(resp.status).to.be.oneOf([400, 404])
      });
      cy.addItem(cartId, emptyQuantity, { failOnStatusCode: false }).then((resp) => {
        expect(resp.status).to.be.oneOf([400, 404])
      });
    });
  });
});