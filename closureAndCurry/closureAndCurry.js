// // here we have a function called "Outer"
// function outer() {
//   var count = 0;
//   function inner() {
//     count++;
//     console.log(count);
//   }
//   // we're returning the inner function
//   return inner;
// }

// const counter = outer();
// counter(); // this will console.log "1"
// counter(); // this will console.log "2"
// counter(); // this will console.log "3"
// counter(); // this will console.log "4"

////////////////

//function increment
function makeCounter() {
  let count = 0; 
  return {
    //function increment
    increment() {
      count++;
      console.log(count);
    },
    //function decrement
    decrement() {
      count--;
      console.log(count);
    }
    
  }
}
  const counterA = makeCounter();
  const counterB = makeCounter();

counterA.increment(); // 1
counterA.increment(); // 2
counterA.decrement(); // 1
counterB.increment(); // 1
