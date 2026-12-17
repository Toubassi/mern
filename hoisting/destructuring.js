// class Vehicle {
//   constructor(manufacturer, model, color) {
//     this.miles = 0;
//     this.manufacturer = manufacturer;
//     this.model = model;
//     this.color = color;
//   }

//   drive() {
//     this.miles += 10;
//     console.log(`You drove your ${ this.constructor.name } and it now has ${this.miles} miles on it.`);
//     return this;
//   }
// }

// class M5 extends Vehicle {
//   constructor(color) {
//     super("BMW", "M5", color);
//     this.hp = 616;
//   }

//   printSpecSummary() {
//     console.log(
//       `BMW M5 with a 4.4L V8 Twin Turbo engine packin ${this.hp}HP and 553 lb-ft TQ`
//     );
//   }
// }

// bmM5 = new M5("red");
// bmM5.printSpecSummary();



// // const car = new Vehicle("BMW", "M5", "blue");
// bmM5.drive().drive();
// // console.log(car.miles); // 10



// parent Vehicle class
class Vehicle {
    constructor(manufacturer, model, color) {
        this.manufacturer = manufacturer;
        this.model = model;
        this.color = color;
        this.miles = 0;
    }
    drive() {
        this.miles += 10;
        console.log(`You drove your ${ this.constructor.name } and it now has ${this.miles} miles on it.`);
    }
    // simple method in the parent class
    parentFunction() {
        return "This is coming from the parent!";
    }
}
// child M5 class
class M5 extends Vehicle {
    constructor(color) {
        super("BMW", "M5", color);
    }
    // simple function in the child class
    childFunction() {
        // by using super, we can call the parent method
        const message = super.parentFunction();
        console.log(message);
    }
}
const m5 = new M5("Blue");
m5.childFunction();