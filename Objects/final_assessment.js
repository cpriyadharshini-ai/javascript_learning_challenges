// Final Assessment – JavaScript Objects
const employees = [
    {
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
    },
    {
        id: 102,
        name: "Priya",
        age: 22,
        salary: 45000,
        department: "AIML",
        experience: 1,
        address: {
            city: "Bangalore",
            state: "Karnataka"
        }
    },
    {
        id: 103,
        name: "Kavin",
        age: 27,
        salary: 55000,
        department: "IT",
        experience: 4,
        address: {
            city: "Chennai",
            state: "Tamil Nadu"
        }
    }
];

// Part 1 – Object fundamentals (4 marks)
// Q1. Print Priya's name and salary using:
// - Dot notation
console.log(employees[1].name);
console.log(employees[1].salary);
// - Bracket notation
console.log(employees[1]["name"]);
console.log(employees[1]["salary"]);
// Q2. Print Kavin's city using nested object access.
console.log(employees[2].address.city);
// Q3. Update Arun's salary to ₹40,000 and add an email property with value "arun@gmail.com".
employees[0].salary=40000;
employees[0].email="arun@gmail.com";
// Q4. Delete Kavin's age property.
delete employees[2].age;

// Part 2 – Destructuring and spread (4 marks)
// Q5. Extract Priya's name, department, and experience using destructuring.
const {name, department, experience}=employees[1];
// Q6. Create a new object called updatedPriya using spread. Change her salary to ₹50,000 and add graduationYear: 2027. 
const updatedPriya={
    ...employees[1],
    salary: 50000,
    graduationYear: 2027
};
// The original Priya object must remain unchanged.
console.log(employees[1]);
console.log(updatedPriya);

// Part 3 – Object utility methods (4 marks)
// Q7. Using Object.keys(), print all properties of Arun.
console.log(Object.keys(employees[0]));
// Q8. Using Object.values() and Object.entries(), print all values and key-value pairs of Kavin.
console.log(Object.values(employees[2]));
console.log(Object.entries(employees[2]));

// Part 4 – References and shallow copy (4 marks)
// Use this object:
const student = {
    name: "Priya",
    marks: 85,
    address: {
        city: "Chennai"
    }
};
/*Q9.
- Create student2 by directly assigning student.
- Change student2.marks to 95.
- Print both objects.
- Explain what happened.*/
const student2=student;
student2.marks=95;
console.log(student);
console.log(student2);
/**Here I assigned an object to another variable. I changed the marks in student2, but changes in both objects. Because both are sharing same reference. */

/*Q10.
- Create student3 using spread.
- Change student3.marks to 100.
- Change student3.address.city to "Mumbai".
- Print student and student3.
- Explain why the marks and city behave differently.*/
const student3={
    ...student,
    marks: 100,
    address:{
        city: "Mumbai"
    }
};
console.log(student);
console.log(student3);
/**Here I created a new object called student3. I copied the properties from student as shallow copy. Then I changed marks as 100 and the city as Mumbai in the address in the student3. and the nested object changed using spread operator and created new object */