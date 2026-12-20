class Card {
  constructor(name, cost) {
    this.name = name;
    this.cost = cost;
  }
}

class Unit extends Card {
  constructor(name, cost, power, res) {
    (super(name, cost), (this.power = power));
    this.res = res;
  }

  attack(target) {
    if (target instanceof Unit) {
      if (target.res > this.power) {
        console.log(
          `The ${target.name}'s resilience is more than ${this.name}'s power, your unit died.`,
        );
        this.power = 0;
      }
      target.res -= this.power;
      console.log(`${target.name} has been attacked by ${this.name}`);
    } else {
      throw new Error("Target is not a Unit.");
    }
  }
}

class Effect extends Card {
  constructor(name, cost, text, stat, magnitude) {
    super(name, cost);
    this.text = text;
    this.stat = stat;
    this.magnitude = magnitude;
  }

  play(target) {
    if (target instanceof Unit) {
      // implement card text here
      if (this.magnitude === "power") {
        if (this.stat > 0) {
          console.log(`${target.name}'s power increased by ${this.stat}.`);
          target.power += this.stat;
        } else {
          console.log(
            `${target.name}'s power decreased by ${Math.abs(this.stat)}.`,
          );
          target.power += this.stat;
        }
      } else if (this.magnitude === "resilience") {
        if (this.stat > 0) {
          console.log(`${target.name}'s resilience increased by ${this.stat}.`);
          target.res += this.stat;
        } else {
          console.log(
            `${target.name}'s resilience decreased by ${Math.abs(this.stat)}.`,
          );
          target.res += this.stat;
        }
      }
    } else {
      throw new Error("Target must be a unit!");
    }
  }
}

const unit1 = new Unit("Red Belt Ninja", 3, 3, 4);

console.log(`${unit1.name}'s resilience: ${unit1.res}`);

const hardAlgo = new Effect(
  "Hard Algorithm",
  2,
  "Increase the target's resilience by 3",
  3,
  "resilience",
);

hardAlgo.play(unit1);
console.log(unit1.res);

const unit2 = new Unit("Black Belt Ninja", 4, 5, 4);

const unhandledPR = new Effect(
  "Unhandled Promise Rejection",
  1,
  "Decrease the target Unit's resilience by 2",
  -2,
  "resilience",
);

unhandledPR.play(unit1);

const pp = new Effect(
  "Pair Programming",
  3,
  "Inctrease the target's power by 2",
  2,
  "power",
);

pp.play(unit1);

unit1.attack(unit2);
