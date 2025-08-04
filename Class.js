//class -class is a blue print which we can form the structure where with that we can create many objects in that structure

class Details {
  name = "shalu";
  age = 10;

  print() {
    console.log(`my Name is ${this.name} and my age is ${this.age} `);
  }
}

let person = new Details();

console.log(person.name);
person.print();

class flower {
  constructor(colour, name, season) {
    this.name = name;
    this.colour = colour;
    this.season = season;
  }

  print() {
    console.log(
      `This is ${this.name}, it is in ${this.colour} colour and it blooms in ${this.season} season`
    );
  }
}

let newFlower = new flower("red", "rose", "Spring");
newFlower.print();
console.log(newFlower.name);

let newFlower2 = new flower("white", "jasmine", "autumn");
newFlower2.print();
console.log(newFlower2.colour);
