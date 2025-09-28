// Arrow functions provide a shorter syntax for writing functions
// They also don't bind their own "this" keyword

// Single-line arrow function
const add = (a, b) => a + b;

// Multi-line arrow function
const square = (n) => {
  return n * n;
};

console.log(add(3, 4)); // 7
console.log(square(5)); // 25
