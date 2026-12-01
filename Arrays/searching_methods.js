const prompt = require('prompt-sync')();
//  Challenge 01 – find()
const products = [
    { name: "Laptop", price: 55000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1500 },
    { name: "Monitor", price: 12000 },
    { name: "Mobile", price: 25000 }
];

// Find the product named "Keyboard".
const find_product=products.find(product=>product.name==="Keyboard");
console.log(find_product);

// Find the first product with a price greater than ₹20,000.
const greater_first_product=products.find(product=>product.price>20000);
console.log(greater_first_product);

// Find the first product with a price less than ₹1,000.
const less_first_product=products.find(product=>product.price<1000);
console.log(less_first_product);

// Find a product named "Tablet". Check what happens when it doesn't exist.
const find_doesnt_exist_product=products.find(product=>product.name=="Tablet");
console.log(find_doesnt_exist_product); /*It returns undefined*/

// Callback practice
function find_products(products){
    if(products.name==="Keyboard"){
        return true;
    }
    return false;
}
const find_the_product=products.find(find_products);
console.log(find_the_product);

// Challenge 02: findIndex()
const employees = [
    { id: 101, name: "Arun", salary: 25000 },
    { id: 102, name: "Priya", salary: 35000 },
    { id: 103, name: "Kavin", salary: 45000 },
    { id: 104, name: "Divya", salary: 30000 },
    { id: 105, name: "Rahul", salary: 50000 }
];

// Find the index of the employee named "Kavin".
const index_of_employee=employees.findIndex(employee=>employee.name==="Kavin");
console.log(index_of_employee);

// Find the index of the first employee whose salary is greater than ₹40,000.
const greater_salary_index=employees.findIndex(employee=>employee.salary>40000);
console.log(greater_salary_index);

// Find the index of an employee with ID 110.
const employee_id=employees.findIndex(employee=>employee.id==110);
console.log(employee_id); /*There is no employee id in 110. so the code returns -1.*/

// Find the index of the first employee whose salary is less than ₹30,000.
const lesser_salary_index=employees.findIndex(employee=>employee.salary<30000);
console.log(lesser_salary_index);

// callback function
function find_name(employees){
    if(employees.name==="Kavin"){
        return true;
    }
    return false;
}
const find_employee_name=employees.findIndex(find_name);
console.log(find_employee_name);

// Challenge 03: indexOf()
console.log("Using indexOf() method");
const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "JavaScript",
    "MongoDB",
    "Python"
];

// Find the index of "JavaScript".
const index_of_js=skills.indexOf("JavaScript");
console.log(index_of_js);


// Find the index of "MongoDB".
console.log(skills.indexOf("MongoDB"));


// Find the index of "Angular" (not available in the array).
console.log(skills.indexOf("Angular"));


// Find the index of the second occurrence of "JavaScript" using fromIndex.
console.log(skills.indexOf("JavaScript", index_of_js+1));


// Find the index of "Python" starting the search from index 3.
console.log(skills.indexOf("Python",3));

// Bonus challenge
let skill=prompt("Enter skill name: ");
const skill_name=skills.indexOf(skill);
if(skill_name!==-1){
    console.log(`Skill found at index ${skill_name}`);
}
else{
    console.log("Skill not found");
}

// Challenge 04: includes()
const skills_list = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "JavaScript",
    "MongoDB",
    "Python"
];
// Task 1: Check whether "JavaScript" exists.
console.log(skills_list.includes("JavaScript"));

// Task 2: Check whether "Angular" exists.
console.log(skills_list.includes("Angular"));

// Task 3: Check whether "Python" exists, starting the search from index 4.
console.log(skills_list.includes("Python",4));

// Task 4: Ask the user to enter a skill using prompt() and check whether that skill exists.
const ski_name=prompt("Enter the skill name: ");
if(ski_name){
    console.log(skills_list.includes(ski_name));
}
else{
    console.log("Not found");
}

// Task 5 – Bonus: Write a function checkSkill(skill) that returns "Skill Available" or "Skill Not Available".
function checkSkill(skill){
    const find_skill=skills_list.includes(skill);
    return find_skill;
}
const target_skill=prompt("Enter the skill name: ");
console.log(checkSkill(target_skill));