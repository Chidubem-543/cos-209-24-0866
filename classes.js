// ES6 Classes allow us to create blueprints for objects

class Person {
  // The constructor initializes the object's properties
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  // Method inside the class
  greet() {
    return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
  }
}

// Create an instance of the class
const john = new Person("John", 25);
console.log(john.greet()); // Output: Hello, my name is John and I am 25 years old.
