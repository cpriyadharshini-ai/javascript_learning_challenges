// Challenge – Object Utility Methods
const employee = {
    id: 101,
    name: "Arun",
    salary: 35000,
    department: "CSE",
    experience: 2
};

// 1. Print all keys.
console.log(Object.keys(employee));
// 2. Print all values.
console.log(Object.values(employee));
// 3. Print all key-value pairs.
console.log(Object.entries(employee));
// 4. Find the total number of properties using Object.keys().
console.log(Object.keys(employee).length);
// 5. Check whether "salary" exists in the keys array using includes().
console.log(Object.keys(employee).includes("salary"));