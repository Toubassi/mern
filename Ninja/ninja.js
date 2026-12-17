class Ninja {
  constructor(name, health) {
    this.name = name;
    this.health = health;
    this.speed = 3;
    this.strength = 3;
  }

  sayName() {
    console.log(`Your name is ${this.name}`);
    return this;
  }

  showStats() {
    console.log(
      `Name: ${this.name}, strength: ${this.strength}, speed: ${this.speed}, health: ${this.health}.`,
    );
    return this;
  }

  drinkSake() {
    this.health += 10;
    console.log(`${this.name} drank some Sake, health is now: ${this.health}`);
    return this;
  }
}

const ninja1 = new Ninja("Hyabusa", 1);
ninja1.sayName().drinkSake().showStats();
