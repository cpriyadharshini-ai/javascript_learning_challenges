// Challenge – Object References & Shallow Copy
const employee1 = {
    name: "Priya",
    salary: 30000,
    address: {
        city: "Chennai",
        state: "Tamil Nadu"
    }
};

// Object Reference
// 1. Create employee2 by assigning employee1 directly.
const employee2=employee1;
// 2. Change employee2.salary to 40000.
employee2.salary=40000;
// 3. Print both objects. Observe the result.
console.log(employee1);
console.log(employee2);

// Shallow Copy
// 4. Create employee3 using the spread operator.
const employee3={
    ...employee1
};
// 5. Change employee3.salary to 50000.
employee3.salary=50000;
// 6. Change employee3.address.city to "Bangalore".
employee3.address.city="Bangalore";
// 7. Print employee1 and employee3.
console.log(employee1);
console.log(employee3);

// Understanding
// 8. Why did changing the salary affect the original in Part A?
/**Because employee1 and employee2 sharing the same reference. So the changes happened, when we change the salary in the employee2. */
// 9. Why did changing the salary not affect the original in Part B?
/**Becuase employee3 is a new object created by using ... spread operator. So the salary changes not affected in original employee1 object. */
// 10. Why did changing the city affect the original even in Part B?
/**Because spread operator creates a shallow. It's only copied outer object not the nested object. So the nested objects still sharing. */