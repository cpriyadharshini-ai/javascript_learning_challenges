// Challenge – Object Destructuring
const employee = {
    id: 101,
    name: "Arun",
    salary: 35000,
    department: "CSE",
    experience: 2
};
// Extract name and salary using destructuring.
const {name, salary}=employee;
// Extract id, department and experience.
const {id, department, experience}=employee;
// Print all extracted variables.
console.log(name);
console.log(salary);
console.log(id);
console.log(department);
console.log(experience);
// Extract name into a variable called employeeName instead of name.
const {name:employeeName}=employee;
console.log(employeeName);