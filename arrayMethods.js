// ES6 array methods allow clean and functional-style operations

const numbers = [1, 2, 3, 4, 5];

// map → transform each element
const squared = numbers.map(n => n * n); 
// [1, 4, 9, 16, 25]

// filter → keep only items that pass a condition
const evens = numbers.filter(n => n % 2 === 0); 
// [2, 4]

// reduce → accumulate values into one result
const sum = numbers.reduce((acc, n) => acc + n, 0); 
// 15

console.log(squared, evens, sum);
