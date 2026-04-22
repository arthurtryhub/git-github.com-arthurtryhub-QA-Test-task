import couponsData from '../../fixtures/coupons.json';
import { validateCartItem } from '../../support/utils';

describe('Cart API - E2E flow', () => {
  let cartId;
  let itemId;
  let testProduct = {
      name: 'Test Product',
      price: 12,
      quantity: 2,
      id: null
    };
  let testProduct2 = {
    name: 'Test Product2',
    price: 20,
    quantity: 4,
    id: null
  };

  beforeEach(() => {
    cy.healthCheck();
  });

  it('Create cart', () => {
    cy.createCart().then((res) => {
      expect(res.status).to.eq(201);
      expect(res.body.cartId).to.exist;
      cartId = res.body.cartId;
    });
  });

  it('Get empty cart', () => {
    cy.getCart(cartId).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body.items).to.be.an('array');
    });
  });

  it('Add item to cart & Verify item', () => {
    cy.addItem(cartId, testProduct).then((resp) => {
      expect(resp.status).to.eq(201);
      expect(resp.body.id).to.exist;
      testProduct.id = resp.body.id;
      validateCartItem(resp, testProduct);
      
      cy.getCart(cartId).then((res) => {
      const items = res.body.items;
      expect(items.length).to.be.greaterThan(0);
      expect(items[0].id).to.eq(testProduct.id);
      expect(items[0].name).to.eq(testProduct.name);
      expect(items[0].price).to.eq(testProduct.price);
      expect(items[0].quantity).to.eq(testProduct.quantity);

      expect(res.body.subtotal).to.eq(testProduct.price * testProduct.quantity);
      });
    });
  });

   Object.values(couponsData.coupons).forEach((coupon) => {
      it(`should test coupon: ${coupon.name}`, () => {
        cy.applyDiscount(cartId, { code: coupon.name }).then((res) => {
          expect(res.status).to.eq(200);
          expect(res.body.discount).to.exist;
           cy.getCart(cartId).then((res) => {
            expect(res.body.subtotal).to.eq(testProduct.price * testProduct.quantity);
            expect(res.body.discount).to.eq((testProduct.price * testProduct.quantity)/100 * coupon.discount);
            expect(res.body.total).to.eq(res.body.subtotal - res.body.discount);
          })
        });
      });
  })
    //Fix bug with discount for multiple items
    // it('Add second item to cart & Verify total with discount', () => {
    // cy.addItem(cartId, testProduct2).then((resp) => {
    //   testProduct2.id = resp.body.id;
    //   expect(resp.status).to.eq(201);
    //   expect(resp.body.id).to.exist;
    //   testProduct2.id = resp.body.id;
    //   validateCartItem(resp, testProduct2);
    //    cy.applyDiscount(cartId, couponsData.coupons.SAVE10.name).then((res) => {
    //     expect(res.status).to.eq(200);
    //     expect(res.body.discount).to.exist;
    //    })
    //    cy.getCart(cartId).then((res) => {
    //         expect(res.body.subtotal).to.eq(testProduct.price * testProduct.quantity);
    //         expect(res.body.discount).to.eq((testProduct.price * testProduct.quantity + testProduct2.price * testProduct2.quantity)/100 * couponsData.coupons.SAVE10.discount);
    //         expect(res.body.total).to.eq(res.body.subtotal - res.body.discount);
    //    })
    //   })
    // })

    it('Delete item from cart & Verify cart is empty again', () => {
    cy.deleteItem(cartId, testProduct.id).then((res) => {
      expect(res.status).to.eq(204);
    });

    cy.getCart(cartId).then((res) => {
      expect(res.body.items).to.have.length(0);
    });

  });
})