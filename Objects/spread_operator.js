// Challenge 07 – Object Spread Operator
const student = {
    name: "Priya",
    age: 20,
    department: "AIML",
    marks: 85
};

// 1. Create a new object studentCopy using spread.
const studentCopy={
    ...student
};
// 2. Add college: "Saveetha Engineering College" to a new object.
const addCollege={
    ...studentCopy,
    college: "Saveetha Engineering College"
};
// 3. Update marks to 95 in a new object.
const updateMark={
    ...studentCopy,
    marks: 95
};
// 4. Add graduationYear: 2027 and update age to 21 in a new object.
const addYear={
    ...studentCopy,
    age: 21,
    graduationYear: 2027
}
// 5. Print the original and all updated objects to verify that the original remains unchanged.
console.log(student);
console.log(studentCopy);
console.log(addCollege);
console.log(updateMark);
console.log(addYear);