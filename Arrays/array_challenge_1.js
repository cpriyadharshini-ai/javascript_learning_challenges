const prompt = require('prompt-sync')();
/*Challenge 01: Array Basics
Task 1: Student Details
Create an array containing the following student details:
- Name
- Age
- Department
- College
- CGPA
Perform these operations:
1. Print the complete array.
2. Print only the student's name.
3. Update the student's CGPA.
4. Add a new element called Graduation Year.
5. Print the updated array length.
Task 2: Create an array of 5 numbers and print the first, middle and last elements.
Task 3: Create an array of 5 fruits. Change the second fruit and print the updated array.
Task 4: Create an empty array and add 3 elements using index positions.
Task 5: Find the sum of all numbers in an array using a basic loop.*/

// Task 1
const student_details=["Chandrapriyadharshini C", 20, "Artificial Intelligence and Machine Learning", "Saveetha Engineering College, Chennai", 7.73];
console.log(student_details);
console.log(student_details[0]);
student_details[4]=9;
student_details.push(2027);
console.log(student_details);
console.log(`Updated Array Length is ${student_details.length}`);

// Task 2
const numbers=[23,45,78,65,32];
console.log(`First element: ${numbers[0]}`);
console.log(`Middle element: ${numbers[Math.floor(numbers.length/2)]}`);
console.log(`Last element: ${numbers[numbers.length-1]}`);

// Task 3
const fruits=["Apple", "Banana", "Mango", "Pineapple", "Watermelon"];
const updated_fruit=fruits.with(1, "Kiwi");
console.log(updated_fruit);

// Task 4
const arr=[];
for(let i=0;i<3;i++){
    arr[i]=prompt(`Enter ${i+1} element: `);
}
console.log(arr);

// Task 5
const num_arr=[12,34,67,43,78,28];
let sum=0;
for(let i=0;i<num_arr.length;i++){
    sum+=num_arr[i];
}
console.log(sum);

// Using reduce()
const sum_value=num_arr.reduce((sum,num) =>{
    return sum+num;
},0);
console.log(sum_value);