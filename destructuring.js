// Destructuring allows extracting values from objects and arrays

const student = { name: "Nifemi", age: 20, course: "COS 209" };

// Object destructuring
const { name, course } = student;
console.log(`${name} is taking ${course}`);
// Output: Nifemi is taking COS 209

// Array destructuring
const scores = [80, 90, 70];
const [math, eng, sci] = scores;
console.log(math, eng, sci);
// Output: 80 90 70
