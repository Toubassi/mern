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

class Sensei extends Ninja {
  constructor(wisdom) {
    super(wisdom);
    this.health = 200;
    this.speed = 10;
    this.strength = 10;
    this.wisdom = wisdom;
  }

  speakWisdom() {
    this.drinkSake();
    console.log(
      "What one programmer can do in one month, two programmers can do in two months.",
    );
    return this;
  }
}

const superSensei = new Sensei("Master Splinter");
superSensei.speakWisdom();
// -> "What one programmer can do in one month, two programmers can do in two months."
superSensei.showStats();
// -> "Name: Master Splinter, Health: 210, Speed: 10, Strength: 10"
