export const validateCartItem = (response, expectedProduct) => {
  expect(response.body.name).to.eq(expectedProduct.name);
  expect(response.body.price).to.eq(expectedProduct.price);
  expect(response.body.quantity).to.eq(expectedProduct.quantity);
};