// Spread operator (...) expands arrays and objects

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Combine arrays
const combined = [...arr1, ...arr2];
console.log(combined);
// Output: [1, 2, 3, 4, 5, 6]

// Copy and extend objects
const student = { name: "Nifemi", age: 20 };
const updatedStudent = { ...student, course: "COS 209" };

console.log(updatedStudent);
// Output: { name: "Nifemi", age: 20, course: "COS 209" }
