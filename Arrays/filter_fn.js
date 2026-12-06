const employees = [
    { id: 101, name: "Arun", salary: 25000, department: "CSE" },
    { id: 102, name: "Priya", salary: 45000, department: "AIML" },
    { id: 103, name: "Kavin", salary: 18000, department: "IT" },
    { id: 104, name: "Divya", salary: 55000, department: "AIML" },
    { id: 105, name: "Rahul", salary: 30000, department: "CSE" }
];

// Find employees whose salary is greater than ₹30,000
const greater_salary=employees.filter(employee=>employee.salary>30000);
console.log(greater_salary);
// Find AIML department employees
const department=employees.filter(employee=>employee.department==='AIML');
console.log(department);
// Find all employees whose salary is greater than ₹25,000.
const high_salary=employees.filter(employee=>employee.salary>25000);
console.log(high_salary);
// Find all employees whose salary is less than ₹30,000.
const less_salary=employees.filter(employee=>employee.salary<30000);
console.log(less_salary);
// Find all employees who belong to the CSE department.
const same_department=employees.filter(employee=>employee.department==='CSE');
console.log(same_department);
// Find all employees whose salary is between ₹20,000 and ₹50,000 (inclusive).
const between_salary=employees.filter(employee=>employee.salary>=20000 && employee.salary<=50000);
console.log(between_salary);
// Find all employees whose names start with the letter D.
const start_name=employees.filter(employee=>employee.name.startsWith('D'));
console.log(start_name);
// Store the matching employee names alone in a new array using filter() and map() together.
const employee_department=employees.filter(employee=>employee.department==='CSE');
const map_name=employee_department.map(employee=>employee.name);
console.log(map_name);


// Challenge 02 – Filter with multiple conditions
// 1. Find employees whose salary is above ₹30,000 AND department is AIML.
const salary_and_department=employees.filter(employee=>employee.salary>30000 && employee.department==='AIML');
console.log(salary_and_department);
// 2. Find employees whose salary is below ₹30,000 OR department is CSE.
const salary_or_department=employees.filter(employee=>employee.salary<30000 || employee.department==='CSE');
console.log(salary_or_department);
// 3. Find employees whose names start with A OR D.
const a_or_d=employees.filter(employee=>employee.name.startsWith('A') || employee.name.startsWith('D'));
console.log(a_or_d);
// 4. Find employees whose salary is above ₹20,000 AND below ₹50,000 AND department is CSE.
const between_salary_department=employees.filter(employee=>employee.salary>20000 && employee.salary<50000 && employee.department==='CSE');
console.log(between_salary_department);
// 5. Find employees whose department is NOT AIML.
const not_aiml=employees.filter(employee=>employee.department!=='AIML');
console.log(not_aiml);
// Find employees whose salary is above ₹25,000, then use map() to create a new array containing only their names and salaries as objects.
const new_salary_array=employees.filter(employee=>employee.salary>25000)
                                .map(employee=>{
                                    return {
                                        name: employee.name,
                                        salary: employee.salary
                                    }
                                });
console.log(new_salary_array);



// Challenge 03 – Dynamic filtering
const prompt = require('prompt-sync')();
// 1. Search by department
// Get a department name using prompt(). Display all employees belonging to that department.
let department_name=prompt("Enter your searching name: ");
const dynamic_department=employees.filter(employee=>employee.department.toLowerCase()===department_name.toLowerCase());
console.log(dynamic_department);
// 2. Search by minimum salary
// Get a salary from the user. Display employees whose salary is greater than the entered amount.
let salary=Number(prompt("Enter salary amount: "));
console.log("Higher salary");
console.log(employees.filter(employee=>employee.salary>salary));
// 3. Search by maximum salary
// Get a salary from the user. Display employees whose salary is less than the entered amount.
console.log("Lesser salary");
console.log(employees.filter(employee=>employee.salary<salary));
// 4. Search by employee name
// Get a letter from the user. Display employees whose names start with that letter. Use startsWith().
let starting_letter=prompt("Enter the starting letter of employee: ").toUpperCase();
console.log(employees.filter(employee=>employee.name.startsWith(starting_letter)));
// 5. Search by salary range
// Get minimum and maximum salary from the user. Display employees whose salaries fall within that range (inclusive).
let min_sal=Number(prompt("Enter the minimum salary: "));
let max_sal=Number(prompt("Enter the maximum salary: "));
console.log(employees.filter(employee=>employee.salary>=min_sal && employee.salary<=max_sal));
// 6. Case-insensitive department search
// Get a department name from the user. Search without worrying about uppercase or lowercase input. For example, aiml, AIML, and Aiml should all work.
let dept_name=prompt("Enter your searching dept name: ");
const case_sensitive=employees.filter(employee=>employee.department.toLowerCase()===dept_name.toLowerCase());
console.log(case_sensitive);
// Get a department name from the user. Use filter() and map() together to display only the employee names belonging to that department.
console.log(case_sensitive.map(employee=>{
    return {
        name: employee.name
    };
}));

// Challenge 04 – Advanced Filter Practice
const employees_details = [
    { id: 101, name: "Arun", salary: 25000, department: "CSE", experience: 1 },
    { id: 102, name: "Priya", salary: 45000, department: "AIML", experience: 3 },
    { id: 103, name: "Kavin", salary: 18000, department: "IT", experience: 1 },
    { id: 104, name: "Divya", salary: 55000, department: "AIML", experience: 4 },
    { id: 105, name: "Rahul", salary: 30000, department: "CSE", experience: 2 },
    { id: 106, name: "Sneha", salary: 60000, department: "IT", experience: 5 }
];
// Find employees with more than 2 years of experience.
console.log(employees_details.filter(employee=>employee.experience>2));
// Find employees with salary above ₹30,000 and experience of at least 3 years.
console.log(employees_details.filter(employee=>employee.salary>30000 && employee.experience>=3));
// Find employees from AIML or IT departments.
console.log(employees_details.filter(employee=>employee.department==='AIML' || employee.department==='IT'));
// Find employees whose experience is between 1 and 3 years (inclusive).
console.log(employees_details.filter(employee=>employee.experience>=1 && employee.experience<=3));
// Find employees who are NOT from CSE and have salary above ₹20,000.
console.log(employees_details.filter(employee=>employee.department!=='CSE' && employee.salary>20000));
// Find employees with salary above ₹25,000 and experience above 1 year. Use filter() and map() to return only their names.
console.log(employees_details.filter(employee=>employee.salary>25000 && employee.experience>1).map(employee=>employee.name));
// Find employees with salary above ₹30,000. Return a new array of objects containing name, department, and experience.
console.log(employees_details.filter(employee=>employee.salary>30000).map(employee=>{
    return {
        name: employee.name,
        department: employee.department,
        experience: employee.experience
    };
}));