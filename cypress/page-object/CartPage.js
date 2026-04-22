
const s = {
  nameInput: '#itemName', 
  priceInput: '#itemPrice',
  quantityInput: '#itemQuantity',
  submitItemBtn: '[type="submit"]',
  discountInput: '#discountCode',
  applyDiscountBtn: '#applyDiscount',

  itemCart: '.cart-item',
  itemCartName: '.cart-item-name',
  itemCartDetailes: '.cart-item-details',
  itemCartSubtotal: '.cart-item-subtotal',
  removeBtn: '[onclick^="removeItem"]',

  subtotal: '#subtotal',
  discount: '#discount',
  total: '#total',
}

const message = 'Please fill out this field.'

class ShoppingCartPage {

  open(){
    cy.visit('');
  }

  validateForm(){
    cy.get(s.nameInput).should('be.visible');
    cy.get(s.priceInput).should('be.visible');
    cy.get(s.quantityInput).should('be.visible');
    cy.get(s.submitItemBtn).should('be.visible'); 
    cy.get(s.discountInput).should('be.visible');
    cy.get(s.applyDiscountBtn).should('be.visible');
  }

  validateEmptyName(){
    cy.get(s.nameInput)
     .should('have.prop', 'validationMessage', message)
     .should('be.visible')
  }

  validateEmptyPrice(){
    cy.get(s.priceInput)
     .should('have.prop', 'validationMessage', message)
     .should('be.visible')
  }

  fillItemDetails(name, price, quantity){
    if(name !== null) {
      cy.get(s.nameInput)
        .invoke('val', name)
        .trigger('input')
        .trigger('change')
    }
    if(price !== null) {
      cy.get(s.priceInput)
        .invoke('val', price)
        .trigger('input')
        .trigger('change')
    }
    if(quantity !== null) {
      cy.get(s.quantityInput)
        .invoke('val', quantity)
        .trigger('input')
        .trigger('change')
    }
  }

  submitItem(){
    cy.get(s.submitItemBtn).click();
  }

  validateItemInCart(name, price, quantity){
      cy.contains(s.itemCart,name) .should('be.visible').within(() => {
      cy.get(s.itemCartDetailes).should('have.text', `$${price.toFixed(2)} x ${quantity}`);
      cy.get(s.itemCartSubtotal).should('have.text', `$${(price * quantity).toFixed(2)}`);
    });
  }
  removeItem(name){
    cy.contains(s.itemCart,name).should('be.visible').within(() => {
      cy.get(s.removeBtn).click();
    })
  }

  validateItemNotExist(name){
    cy.contains(s.itemCart,name).should('not.exist');
  } 

  applyDiscount(code){
    cy.get(s.discountInput).type(code);
    cy.get(s.applyDiscountBtn).click();
  }

  validateTotal(subtotal, discount, total){
    cy.get(s.subtotal).should('have.text', `$${subtotal.toFixed(2)}`);
    cy.get(s.discount).should('have.text', `-$${discount.toFixed(2)}`);
    cy.get(s.total).should('have.text', `$${total.toFixed(2)}`);
  }
}

export default new ShoppingCartPage();