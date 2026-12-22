const shoppingCart = [
  { name: "Laptop Stand", price: 25, quantity: 2 },
  { name: "Wireless Mouse", price: 18, quantity: 1 },
  { name: "USB-C Cable", price: 9.5, quantity: 3 },
];

const emptyCart = [];

const shoppingCartNames = shoppingCart.map((item) => `${item.name}`);
// console.log(shoppingCartNames)
const shoppingCartNamesAndPrices = shoppingCart.map(
  (item) => `${item.name} - price: $${item.price * item.quantity}`,
);
// console.log(shoppingCartNamesAndPrices)
const greaterThan1 = shoppingCart.filter((item) => item.quantity > 1);
console.log(greaterThan1);
const itemsCheaper20 = shoppingCart
  .filter((item) => item.price < 20)
  .map((item) => `${item.name}`);
console.log(itemsCheaper20);

console.log(emptyCart);
console.log(shoppingCart);

// i would use map() when i want to access and list items in an object
// i would use filter() when i want to find objects that matches my input
