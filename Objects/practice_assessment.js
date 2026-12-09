// Challenge – Employee Object Assessment
// Topics: Object creation, accessing, updating, nested objects, destructuring, spread operator, and utility methods.
const employee = {
    id: 101,
    name: "Arun",
    age: 25,
    salary: 35000,
    department: "CSE",
    experience: 2,
    address: {
        city: "Chennai",
        state: "Tamil Nadu"
    }
};
// 1. Access properties
// - Print employee name using dot notation.
console.log(employee.name);
// - Print salary using bracket notation.
console.log(employee["salary"]);
// - Print the employee's city.
console.log(employee.address.city);
// 2. Modify the object
// - Update salary to 40000.
employee.salary=40000;
// - Add a property email: "arun@gmail.com".
employee.email="arun@gmail.com";
// - Add pincode: 600077 inside address.
employee.address.pincode=600077;
// 3. Destructuring
// - Extract name, department, and salary into separate variables.
const {name, department, salary}=employee;
// - Print all three.
console.log(name);
console.log(department);
console.log(salary);
// 4. Spread operator
// - Create a new object called updatedEmployee using spread.
// - Change the salary to 45000.
// - Add graduationYear: 2024.
// - Don't modify the original employee object.
const updatedEmployee={
    ...employee,
    salary: 45000,
    graduationYear: 2024
};
// 5. Utility methods
// - Print all keys of updatedEmployee.
console.log(Object.keys(updatedEmployee));
// - Print all values.
console.log(Object.values(updatedEmployee));
// - Find the total number of properties.
console.log(Object.keys(updatedEmployee).length);
// - Check whether "graduationYear" exists.
console.log(Object.keys(updatedEmployee).includes("graduationYear"));