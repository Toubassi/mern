function ninjaBelt(ninja) {
  return function belt(beltColor) {
    //note the closure here!
    console.log("Ninja " + ninja + " has earned a " + beltColor + " belt.");
  };
}
ninjaBelt("Eileen")("black"); //note the double invocation here.
///////////////////////////////

function multiplyNums(a) {
  return function (b) {
    return a * b;
  };
}

console.log(multiplyNums(3)(4));

let numsberrs =[1,2,3]

const double = multiplyNums(2);
console.log(numsberrs.map(double)); // [2, 4, 6]
