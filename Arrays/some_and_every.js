// Challenge 01 – Basic some()
const students = [
    { id: 101, name: "Arun", marks: 85, department: "CSE" },
    { id: 102, name: "Priya", marks: 92, department: "AIML" },
    { id: 103, name: "Kavin", marks: 45, department: "IT" },
    { id: 104, name: "Divya", marks: 78, department: "AIML" },
    { id: 105, name: "Rahul", marks: 55, department: "CSE" }
];
// Check whether at least one student scored above 90.
console.log(students.some(student=>student.marks>90));
// Check whether at least one student belongs to the IT department.
console.log(students.some(student=>student.department==='IT'));
// Check whether at least one student failed (marks below 50).
console.log(students.some(student=>student.marks<50));
// Check whether any student scored exactly 100.
console.log(students.some(student=>student.marks===100));
// Check whether at least one student scored below 40.
console.log(students.some(student=>student.marks<40));
console.log("--------------------------");

// Challenge 02 – Practical some()
// 1. Check whether any student belongs to the CSE department.
console.log(students.some(student=>student.department==='CSE'));
// 2. Check whether any student scored above 95.
console.log(students.some(student=>student.marks>95));
// 3. Check whether any student has marks between 70 and 90 (inclusive).
console.log(students.some(student=>student.marks>=70 && student.marks<=90));
// 4. Check whether any student's name starts with D.
console.log(students.some(student=>student.name.startsWith('D')));
// 5. Check whether any student belongs to the AIML department AND scored above 90.
console.log(students.some(student=>student.department==='AIML' && student.marks>90));
console.log("--------------------------");

// Challenge 01 – Basic every()
// 1. Check whether all students scored above 40.
console.log(students.every(student=>student.marks>40));
// 2. Check whether all students belong to the AIML department.
console.log(students.every(student=>student.department==='AIML'));
// 3. Check whether all students scored below 100.
console.log(students.every(student=>student.marks<100));
// 4. Check whether every student has marks greater than or equal to 35.
console.log(students.every(student=>student.marks>=35));
// 5. Check whether all student names have more than 3 characters.
console.log(students.every(student=>student.name.length>3));
console.log("--------------------------");

// Challenge 02 – Practical every()
// 1. Check whether all students scored above 50.
console.log(students.every(student=>student.marks>50));
// 2. Check whether all students belong to either CSE or AIML.
console.log(students.every(student=>student.department==='AIML' || student.department==='CSE'));
// 3. Check whether every student has marks between 40 and 100 (inclusive).
console.log(students.every(student=>student.marks>=40 && student.marks<=100));
// 4. Check whether all student names start with an uppercase letter.
console.log(students.every(student=>student.name.charAt(0)===student.name.charAt(0).toUpperCase()));
// 5. Check whether every student scored at least 50 AND belongs to the AIML department.
console.log(students.every(student=>student.marks>=50 && student.department==='AIML'));
console.log("--------------------------");

// Challenge 03 – Mixed assessment
// 1. Check whether at least one student scored above 90.
console.log(students.some(student=>student.marks>90));
// 2. Check whether every student scored at least 40.
console.log(students.every(student=>student.marks>=40));
// 3. Check whether at least one student belongs to IT and scored below 50.
console.log(students.some(student=>student.department==='IT' && student.marks<50));
// 4. Check whether every student belongs to CSE or AIML.
console.log(students.every(student=>student.department==='AIML' || student.department==='CSE'));
// 5. Check whether at least one student scored above 80 AND every student scored below 100.
console.log(students.some(student=>student.marks>80) && students.every(student=>student.marks<100));