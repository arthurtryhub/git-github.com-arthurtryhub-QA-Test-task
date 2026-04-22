import couponsData from '../../fixtures/coupons.json';
import CartPage from '../../page-object/CartPage';
import { validateCartItem } from '../../support/utils';

const zeroDiscount = 0;
let subtotal;
let testProduct2 = {
  name: 'Test Product 2',
  price: 20,
  quantity: 2,
};

describe('Cart UI Positive', () => {
  let testProduct = {
      name: 'Test Product',
      price: 12,
      quantity: 2,
    };


  beforeEach(() => {
    cy.healthCheck();
    cy.intercept('POST', '/cart').as('getCart')
    CartPage.open();
    cy.wait('@getCart')
  });

  it('Validate cart From', () => {
    CartPage.validateForm();
  });

  it('Add new item & validate it ', () => {
    CartPage.fillItemDetails(testProduct.name, testProduct.price, testProduct.quantity);
    CartPage.submitItem();
    CartPage.validateItemInCart(testProduct.name, testProduct.price, testProduct.quantity)
    CartPage.validateTotal(testProduct.price * testProduct.quantity, zeroDiscount, (testProduct.price * testProduct.quantity)
  );
  });

  it('Add 2nd itemы to cart & Remove on both of them ', () => {  
    subtotal = (testProduct.price * testProduct.quantity) + (testProduct2.price * testProduct2.quantity);    
    CartPage.fillItemDetails(testProduct.name, testProduct.price, testProduct.quantity);
    CartPage.submitItem();
    CartPage.fillItemDetails(testProduct2.name, testProduct2.price, testProduct2.quantity);
    CartPage.submitItem();

    CartPage.validateTotal(subtotal, zeroDiscount, subtotal);

    CartPage.removeItem(testProduct2.name);
    CartPage.validateItemNotExist(testProduct2.name);
    CartPage.removeItem(testProduct.name);
    CartPage.validateItemNotExist(testProduct.name);
  });

  it('Validate discount in cart', () => {
    subtotal = (testProduct.price * testProduct.quantity);
    CartPage.fillItemDetails(testProduct.name, testProduct.price, testProduct.quantity);
    CartPage.submitItem();
    CartPage.applyDiscount(couponsData.coupons.HALF.name);
    cy.on('window:alert', (text) => {
      expect(text).to.eq('Discount code applied!')
    })
    CartPage.validateTotal(subtotal, subtotal/100*couponsData.coupons.HALF.discount, subtotal - (subtotal/100*couponsData.coupons.HALF.discount));
  });
})

describe('Cart UI Negative', () => {
  let testProduct = {
      name: 'Test Product',
    };
  let discountIncorrect = 'INVALIDCODE';

  beforeEach(() => {
    cy.healthCheck();
    cy.intercept('POST', '/cart').as('getCart')
    CartPage.open();
    cy.wait('@getCart')
  });

  it('Send EmptyForm ', () => {
    CartPage.submitItem();
    CartPage.validateEmptyName();
    CartPage.fillItemDetails(testProduct.name, null, null);
    CartPage.submitItem();
    CartPage.validateEmptyPrice();
  })

  it('Send incorrect discount code ', () => {
    CartPage.fillItemDetails(testProduct2.name, testProduct2.price, testProduct2.quantity);
    CartPage.submitItem();
    CartPage.applyDiscount(discountIncorrect);
    cy.on('window:alert', (text) => {
      expect(text).to.eq('Error: Invalid discount code')
    })
    CartPage.validateTotal(testProduct2.price * testProduct2.quantity, zeroDiscount, testProduct2.price * testProduct2.quantity);
  })
})