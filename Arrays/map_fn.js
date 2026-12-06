const prompt = require('prompt-sync')();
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

// map() function
const numbers = [5, 10, 15, 20, 25];
// Create a new array containing the square of every number.
let square_numbers=numbers.map(num=>{
    return num*num;
});
console.log(square_numbers);
// Create a new array containing each number multiplied by 5.
let multiples_of_5=numbers.map(num=>{
    return 5*num;
});
console.log(multiples_of_5);
// Add 10 to every number and store the results in a new array.
let add_10_number=numbers.map(num=>{
    return 10+num;
});
console.log(add_10_number);
// Convert every number into a string.
let convert_to_string=numbers.map(num=>{
    return num.toString();
});
console.log(convert_to_string);
// Print both the original array and the new array to verify that the original is unchanged.
console.log("--------Original Array--------");
console.log(numbers);
console.log("--------New Array--------");
console.log(square_numbers);
console.log(multiples_of_5);
console.log(add_10_number);
console.log(convert_to_string);

// map() Working with Objects
const employees = [
    { id: 101, name: "Arun", salary: 25000 },
    { id: 102, name: "Priya", salary: 35000 },
    { id: 103, name: "Kavin", salary: 45000 },
    { id: 104, name: "Divya", salary: 30000 }
];
// Create a new array containing only employee names.
let employee_name=employees.map(employee=>employee.name);
console.log(employee_name);
// Create a new array containing only employee salaries.
let employee_salary=employees.map(employee=>employee.salary);
console.log(employee_salary);
// Increase every employee's salary by ₹5,000 and return the updated salary values.
let increse_salary=employees.map(employee=>employee.salary+5000);
console.log(increse_salary);
// Create a new array containing employee names in uppercase.
let uppercase_name=employees.map(employee=>employee.name.toUpperCase());
console.log(uppercase_name);
// Create a new array with this format:
/*["Arun earns ₹25000",
 "Priya earns ₹35000",
 "Kavin earns ₹45000",
 "Divya earns ₹30000"]*/
let employee_detail=employees.map(employee=>`${employee.name} earns ₹${employee.salary}`);
console.log(employee_detail);

// Conditional map()
const students_details = [
    { id: 101, name: "Arun", marks: 85 },
    { id: 102, name: "Priya", marks: 92 },
    { id: 103, name: "Kavin", marks: 45 },
    { id: 104, name: "Divya", marks: 78 },
    { id: 105, name: "Rahul", marks: 55 }
];
// Create a new array containing each student's name and their result (Pass if marks are 50 or above, otherwise Fail).
let student_name=students_details.map(student=>{
    if(student.marks>=50){
        return `${student.name} is Pass`;
    }
    else{
        return `${student.name} is Fail`;
    }
});
console.log(student_name);
// Create a new array containing each student's marks multiplied by 2.
let marks_multiply=students_details.map(student=>student.marks*2);
console.log(marks_multiply);
// Create a new array of objects containing only name and result.
let name_and_result=students_details.map(student=>{
    return {
        name: student.name,
        result: student.marks>=50 ? 'Pass' : 'Fail'
    };
});
console.log(name_and_result);
// Create a new array where every student's marks are increased by 5, without modifying the original objects.
let increase_by_5=students_details.map(student=>student.marks+5);
console.log(increase_by_5);
// Create a new array containing student details in this format:
/*Arun scored 85 marks
Priya scored 92 marks
Kavin scored 45 marks
*/
let student_format=students_details.map(student=>`${student.name} scored ${student.marks} marks`);
console.log(student_format);

// updated marks
const updated_marks=students_details.map(student=>({
    ...student,
    marks: student.marks+5
}));
console.log(updated_marks);

// Employee Management
const employees_details = [
    { id: 101, name: "Arun", salary: 25000, department: "CSE" },
    { id: 102, name: "Priya", salary: 45000, department: "AIML" },
    { id: 103, name: "Kavin", salary: 18000, department: "IT" },
    { id: 104, name: "Divya", salary: 55000, department: "AIML" },
    { id: 105, name: "Rahul", salary: 30000, department: "CSE" }
];
// Create a new array containing employee names with their salaries.
let employee_name_salary=employees_details.map(employee=>`${employee.name} and their salary ${employee.salary}`);
console.log(employee_name_salary);
// Increase every employee's salary by 10% and return updated employee objects.
const update_salary=employees_details.map(employee=>({
    ...employee,
    salary:employee.salary*1.10
}));
console.log(update_salary);
// Create a new array containing employee names in uppercase and their department.
let uppercase_employeename=employees_details.map(employee=>`${employee.name.toUpperCase()} and the department is ${employee.department}`);
console.log(uppercase_employeename);
// Give employees with salaries above ₹30,000 a "Senior" label; others get "Junior". Return objects with name and label.
let label=employees_details.map(employee=>{
    return {
        name: employee.name,
        label: employee.salary>30000?'Senior':'Junior'
    };
});
console.log(label);
// Create a new array containing employee details in this format: "PRIYA works in AIML and earns ₹45000".
const format_detail=employees_details.map(employee=>`${employee.name.toUpperCase()} works in ${employee.department} and earns ₹${employee.salary}`);
console.log(format_detail);