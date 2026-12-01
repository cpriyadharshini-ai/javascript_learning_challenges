// Challenge 01 – sort()

const marks = [78, 45, 90, 32, 65, 88, 50];

const names = ["Priya", "Arun", "Divya", "Kavin", "Rahul"];

const salaries = [25000, 50000, 18000, 35000, 60000];

// Task 1: Sort marks in ascending order.
console.log(marks.sort((a,b)=>a-b));

// Task 2: Sort marks in descending order.
console.log(marks.sort((a,b)=>b-a));

// Task 3: Sort names alphabetically (A–Z).
console.log(names.sort());

// Task 4: Sort salaries from highest to lowest.
console.log(salaries.sort((a,b)=>b-a));

// Task 5: Create a new sorted array from marks without changing the original array. (Hint: toSorted())
const to_sorted=marks.toSorted((a,b)=>a-b)
console.log(to_sorted); /*toSorted() creates a new array to sort the marks*/
console.log(marks); /* but the marks old array doesn't change*/
const sorted=marks.sort((a,b)=>a-b);
console.log(sorted); /*sort() doesn't creates a new array to sort the marks*/
console.log(marks); /*So the original array changed too. */

//  Challenge 02 – forEach()
const employees = [
    { name: "Arun", salary: 25000 },
    { name: "Priya", salary: 35000 },
    { name: "Kavin", salary: 45000 },
    { name: "Divya", salary: 30000 }
];

// Print every employee's name.
employees.forEach(employee=>{
    console.log(employee.name);
});


// Print every employee's salary.
employees.forEach(employee=>{
    console.log(employee.salary);
});


// Print each employee's name and salary together.
employees.forEach(employee=>{
    console.log(`${employee.name} => ${employee.salary}`);
})

// Calculate the total salary using forEach() (don't use reduce() yet).
let sum=0;
employees.forEach(employee=>{
    return sum+=employee.salary;
});
console.log(sum);

// forEach() challenge one by one
const students = [
    { id: 101, name: "Arun", marks: 85, department: "CSE" },
    { id: 102, name: "Priya", marks: 92, department: "AIML" },
    { id: 103, name: "Kavin", marks: 67, department: "IT" },
    { id: 104, name: "Divya", marks: 78, department: "AIML" },
    { id: 105, name: "Rahul", marks: 55, department: "CSE" }
];

// Student Report
// 1. Print each student's name with their ID.
students.forEach(student=>{
    console.log(`Student name is ${student.name} and the id is ${student.id}`);
});
// 2. Print each student's name with their marks.
students.forEach(student=>{
    console.log(`Student name is ${student.name} and the marks is ${student.marks}`);
});
// 3. Print only students who scored above 80 using if inside forEach().
students.forEach(student=>{
    if(student.marks>80){
        console.log(`Above 80 students ${student.marks}`);
    }
});
// 4. Print each student's department in uppercase.
students.forEach(student=>{
    console.log(student.department.toUpperCase());
});

// Marks Analysis
// 1. Calculate the total marks of all students.
let totalmark=0;
students.forEach(student=>{
    totalmark+=student.marks;
});
console.log(`Total marks of all students is ${totalmark}`);
// 2. Calculate the average marks using forEach().
const avg_mark=totalmark/students.length;
console.log(avg_mark);
// 3. Count how many students scored above 75.
let count=0;
students.forEach(student=>{
    if(student.marks>75){
        count+=1;
    }
});
console.log(count);
// 4. Count how many students failed (marks below 60).
let count_of_pass=0;
let count_of_fail=0;
students.forEach(student=>{
    if(student.marks<60){
        count_of_fail+=1;
    }
    else{
        count_of_pass+=1;
    }
})
console.log(count_of_fail);

// Department Search
// 1. Print only students from the AIML department.
students.forEach(student=>{
    if(student.department==="AIML"){
        console.log(student.name);
    }
});
// 2. Count the number of CSE students.
let count_of_cse=0;
students.forEach(student=>{
    if(student.department==="CSE"){
        count_of_cse+=1;
    }
});
console.log(count_of_cse);
// 3. Print students who are not from the IT department.
students.forEach(student=>{
    if(student.department!=="IT"){
        console.log(student.name);
    }
});
// 4. Print the names of students whose marks are between 70 and 90 (inclusive).
students.forEach(student=>{
    if(student.marks>=70 && student.marks<=90){
        console.log(student.name);
    }
});

// Scholarship Eligibility
// 1. Print students who scored 90 or above.
students.forEach(student=>{
    if(student.marks>=90){
        console.log(student.name);
    }
});
// 2. Print "Eligible" for marks above 80; otherwise print "Not Eligible".
students.forEach(student=>{
    if(student.marks>80){
        console.log(`${student.name} is Eligible`);
    }
    else{
        console.log("Not Eligible");
    }
});
// 3. Calculate the total marks scored by eligible students (above 80).
let sum_of_eligible=0;
students.forEach(student=>{
    if(student.marks>80){
        sum_of_eligible+=student.marks;
    }
});
console.log(sum_of_eligible);
// 4. Count the number of eligible students.
// 3. Calculate the total marks scored by eligible students (above 80).
let count_of_eligible=0;
students.forEach(student=>{
    if(student.marks>80){
        count_of_eligible+=1;
    }
});
console.log(count_of_eligible);

// Final dashboad look
console.log(`Total students: ${students.length}`);
console.log(`Total marks: ${totalmark}`);
console.log(`Average mark: ${avg_mark}`);
console.log(`Total passed: ${count_of_pass}`);
console.log(`Total fails: ${count_of_fail}`);