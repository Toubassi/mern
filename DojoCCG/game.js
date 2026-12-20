class Card{
  constructor(name, cost){
    this.name = name;
    this.cost = cost;
  }
}

class Unit extends Card {
  constructor(name, cost, power, res){
    super(name, cost),
    this.power = power;
    this.res = res;
  }

  attack(target){
    if (target instanceof Unit){
      if (target.res > this.power){
        console.log(`The ${target.name}'s resilience is more than ${this.name}'s power, your unit died.`)
        this.power = 0;
      }
      target.res -= this.power;
    } else {
      throw new Error( "Target is not a Unit." )
    }
  }
}

class Effect extends Card{
  constructor(name, cost, text, stat, magnitude){
    super(name, cost);
    this.text = text;
    this.stat = stat;
    this.magnitude = magnitude;
  }

  play(target) {
    if(target instanceof Unit) {
        // implement card text here
        if(this.magnitude == "power"){
          console.log(`${target.name}'s power increased by ${this.stat}.`)
          target.power += this.stat;
        } else {
          target.power -= this.stat;
        }
    } else {
        throw new Error( "Target must be a unit!" );
    }
  }

}

const Ninja = new Unit("Ninja", 200, 15, 100);
const Orc = new Unit("Orc", 20, 20, 100);
const powerMagic = new Effect("Magic", 20, "Increase the Target Unit's power by 5", 5, "power")
console.log(Ninja.res);
console.log(Orc.res);
Ninja.attack(Orc);
powerMagic.play(Orc);
console.log(Orc.name, Orc.res);
