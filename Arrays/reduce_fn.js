// Challenge 01 – Basic reduce()
const numbers = [5, 10, 15, 20, 25];
// Calculate the sum of all numbers using reduce().
console.log(numbers.reduce((sum, num)=>{
    return sum+num;
},0));
// Calculate the product (multiplication) of all numbers.
console.log(numbers.reduce((mul, num)=>{
    return mul*num;
},1));
// Find the sum of only even numbers using reduce().
console.log(numbers.reduce((even_sum, num)=>{
    if(num%2==0){
        even_sum+=num;
    }
    return even_sum;
},0));
// Find the sum of only odd numbers using reduce().
console.log(numbers.reduce((odd_sum, num)=>{
    if(num%2!=0){
        odd_sum+=num;
    }
    return odd_sum;
},0));
// Find the total of all numbers after multiplying each number by 2, using only reduce().
console.log(numbers.reduce((total, num)=>{
    return total+(num*2);
},0));

// Challenge 02 – Working with Objects
const employees = [
    { id: 101, name: "Arun", salary: 25000, department: "CSE", experience: 2 },
    { id: 102, name: "Priya", salary: 45000, department: "AIML", experience: 3 },
    { id: 103, name: "Kavin", salary: 18000, department: "IT", experience: 5 },
    { id: 104, name: "Divya", salary: 55000, department: "AIML", experience: 1 },
    { id: 105, name: "Rahul", salary: 30000, department: "CSE", experience: 3 }
];
// Calculate the total salary of all employees.
console.log(employees.reduce((total, employee)=>{
    return total+employee.salary;
},0));
// Calculate the total salary of only AIML department employees.
console.log(employees.reduce((total, employee)=>{
    if(employee.department==='AIML'){
        total+=employee.salary;
    }
    return total;
},0));
// Count the total number of employees using reduce().
console.log(employees.reduce((count, employee)=>{
    return count+1;
},0));
// Calculate the total salary of employees earning above ₹30,000.
console.log(employees.reduce((total, employee)=>{
    if(employee.salary>30000){
        total+=employee.salary;
    };
    return total;
},0));
// Calculate the average salary of all employees using reduce().
let count_employee=employees.length;
const total_salary=employees.reduce((total, employee)=>{
    return total+employee.salary;
},0);
console.log(total_salary/count_employee);

// Challenge 03 – Advanced reduce() practice
// Find the highest salary using reduce().
const high_salary=employees.reduce((max, employee)=>{
    if(max<employee.salary){
        max=employee.salary;
    }
    return max;
},0);
console.log(high_salary);
// Find the lowest salary using reduce().
const low_salary=employees.reduce((min, employee)=>{
    if(min>employee.salary){
        min=employee.salary;
    }
    return min;
},employees[0].salary);
console.log(low_salary);
// Count how many employees belong to the CSE department.
console.log(employees.reduce((count, employee)=>{
    if(employee.department==='CSE'){
        count+=1;
    }
    return count;
},0));
// Calculate the total salary of employees with more than 2 years of experience. (Add an experience property to the employee objects first.)
console.log(employees.reduce((total, employee)=>{
    if(employee.experience>2){
        total+=employee.salary;
    }
    return total;
},0));
// Find the employee who has the highest salary. Return the complete employee object.
console.log(employees.reduce((max, employee)=>{
    if(max.salary<employee.salary){
        return employee;
    }
    return max;
},employees[0]));
// Calculate the total salary after giving every employee a ₹5,000 increment. Don't modify the original employee objects.
console.log(employees.reduce((total, employee)=>{
    return total+=(employee.salary+5000);
},0));

// Challenge 04 – Reduce with arrays and strings
const students = [
    { name: "Arun", marks: 85, department: "CSE" },
    { name: "Priya", marks: 92, department: "AIML" },
    { name: "Kavin", marks: 45, department: "IT" },
    { name: "Divya", marks: 78, department: "AIML" },
    { name: "Rahul", marks: 55, department: "CSE" }
];
// Use reduce() to create an array containing all student names.
console.log(students.reduce((name, student)=>{
    name.push(student.name);
    return name;
},[]));
// Use reduce() to create an array containing students who scored 80 or above.
console.log(students.reduce((mark, student)=>{
    if(student.marks>=80){
        mark.push(student);
    }
    return mark;
},[]));
// Use reduce() to create an object containing the count of students in each department.
// Expected structure:
// { CSE: 2, AIML: 2, IT: 1 }
console.log(students.reduce((count, student)=>{
    count[student.department] = (count[student.department] || 0) + 1;
    return count;
},{}));
// Use reduce() to find the student with the highest marks. Return the complete object.
console.log(students.reduce((max, student)=>{
    if(max.marks<student.marks){
        return student;
    }
    return max;
},students[0]));
// Use reduce() to calculate the total marks of students who passed (marks >= 50).
console.log(students.reduce((total, student)=>{
    if(student.marks>=50){
        total+=student.marks;
    }
    return total;
},0));
// Use reduce() to create a string containing all student names separated by commas.
console.log(students.reduce((string, student) => {
    if (string==="") {
        return student.name;
    }
    return string + ", " + student.name;
},""));

// Challenge 05 – Final reduce() assessment
const products = [
    { name: "Laptop", price: 55000, quantity: 2, category: "Electronics" },
    { name: "Mouse", price: 500, quantity: 5, category: "Accessories" },
    { name: "Keyboard", price: 1500, quantity: 3, category: "Accessories" },
    { name: "Monitor", price: 12000, quantity: 2, category: "Electronics" },
    { name: "Headphones", price: 2500, quantity: 4, category: "Accessories" }
];
// Calculate the total number of products (sum of quantities).
console.log(products.reduce((sum, product)=>{
    return sum+=product.quantity;
},0));
// Calculate the total inventory value (price × quantity).
console.log(products.reduce((total, product)=>{
    return total+=(product.price*product.quantity);
},0));
// Find the most expensive product and return its complete object.
console.log(products.reduce((expensive, product)=>{
    if(product.price>expensive.price){
        return product;
    };
    return expensive;
},products[0]));
// Count how many products belong to each category.
console.log(products.reduce((count, product)=>{
    count[product.category]=(count[product.category] || 0)+1;
    return count;
},{}));
// Create an array containing only product names.
console.log(products.reduce((name, product)=>{
    name.push(product.name)
    return name;
},[]));
// Calculate the total inventory value of Electronics products only.
console.log(products.reduce((total, product)=>{
    if(product.category==='Electronics'){
        total+=(product.price*product.quantity);
    }
    return total;
},0));