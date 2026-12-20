const shoppingCart = [
  { name: "Laptop Stand", price: 25, quantity: 2 },
  { name: "Wireless Mouse", price: 18, quantity: 1 },
  { name: "USB-C Cable", price: 9.5, quantity: 3 },
];

const emptyCart = [];

function getCartTotal(cart) {
  return cart.reduce((total, item) => {
    const itemCost = item.quantity * item.price;
    return total + itemCost;
  }, 0);
}
console.log(getCartTotal(shoppingCart));
console.log(getCartTotal(emptyCart));

// const numbers = [10, 20, 30 , 40]
// const total = numbers.reduce((accumulator, currentItem) => {
//   return accumulator + currentItem;
// }, 0)
// console.log(total)

///////////////////////////////////////////////////////////
// Your turn — Supervised practice
// I want you to solve these yourself before we move to more advanced uses of reduce().
// Exercise 1 — Predict the output
// Without running the code, tell me what result will contain and explain each iteration.

const numbers = [5, 10, 15];

const result = numbers.reduce((acc, number) => {
  return acc + number;
}, 100);
// the total of numbers (30) + 100 = 130
console.log(result);
//first iteration: acc = 100 + value in index[0] = 105
//second iteration: acc = 105 + value in index [1] = 115
//third iteration: acc = 115 + value in index [2] = 130

////////////////////////////////////////////////////////////////////////////////////////

// Exercise 2 — Calculate the total quantity
// Using your original shoppingCart, calculate the total number of individual items purchased, regardless of their prices.

// Complete the following code.
const totalQuantity = shoppingCart.reduce((acc, item) => {
  // Your code here
  return acc + item.quantity;
}, 0);

console.log(totalQuantity);
// Expected output:
// 6

///////////////////////////////////////////////////

// Exercise 3 — Find the mistake
// A developer wrote the following code.
const total = shoppingCart.reduce((acc, item) => {
  //acc + item.price * item.quantity; missing return and () around item.price * item.quantity
  return acc + item.price * item.quantity;
}, 0);

console.log(total);
