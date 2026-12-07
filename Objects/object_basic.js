/*challenge - 01
Create an object called my_details containing:
1. Your name
2. Your age
3. Your degree
4. Your college
5. Your graduation year*/
const my_details={
    name: "Chandrpriyadharshini C",
    age: 20,
    degree: "B.Tech",
    college: "Saveetha Engineering College, Chennai",
    graduation_year: 2027
};
console.log(my_details);

// Challenge 02 – Accessing Properties
// 1. Print your name using dot notation.
console.log(my_details.name);
// 2. Print your age using bracket notation.
console.log(my_details["age"]);
// 3. Print your degree using dot notation.
console.log(my_details.degree);
// 4. Print your college using bracket notation.
console.log(my_details["college"]);
// 5. Print your graduation year using dot notation.
console.log(my_details.graduation_year);
// Print this sentence using object properties:
// My name is Chandrpriyadharshini C. I am studying B.Tech at Saveetha Engineering College, Chennai.
console.log(`My name is ${my_details.name}. I am studying ${my_details["degree"]} at ${my_details.college}.`);