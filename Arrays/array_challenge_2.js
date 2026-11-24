// Challenge 02 – Shopping Cart
// challenge 1 - push, pop, shift, unshift
const cart = ["Laptop", "Mouse", "Keyboard"];

// Task 1
cart.push("Monitor", "Headphones");
console.log(cart);

// Task 2
const removed_product=cart.pop();
console.log(removed_product);

// Task 3
cart.unshift("Mobile");
console.log(cart);

// Task 4
cart.shift();
console.log(cart);

// Bonus challenge
console.log(cart.length);
console.log(cart[0]);
console.log(cart[cart.length-1]);


// challenge 2 -splice
const products = ["Laptop", "Mouse", "Keyboard", "Monitor", "Speaker"];

// Task 1
products.splice(2,1);
console.log(products);

// Task 2
products.splice(2,0, "Tablet");
console.log(products);

// Task 3
products.splice(4, 1, "Headphones");
console.log(products);

// Task 4
products.splice(0,2)
console.log(products);


// challenge 3 - slice
const students = ["Arun", "Priya", "Kavin", "Divya", "Rahul", "Sneha"];

// 1. Extract the first three students.
const extracted_students=students.slice(0,3);
console.log(extracted_students);

// 2. Extract the last three students.
const extracted_last_students=students.slice(3);
console.log(extracted_last_students);

// 3. Extract students from index 1 to index 4 (excluding index 4).
const specific_position=students.slice(1,4);
console.log(specific_position);

// 4. Create a complete copy of the array using slice().
const copied_array=students.slice();
console.log(copied_array);

// 5. Use negative indexing to extract the last two students.
const negative_index=students.slice(-2);
console.log(negative_index);

// Bonus challenge: After creating a copy, change the first element of the copied array. Check whether the original array changes.
console.log(copied_array);
copied_array[0]="JK";
console.log(copied_array);
console.log(students);


// challenge 4 - concat()
const batchA = ["Arun", "Priya", "Kavin"];
const batchB = ["Divya", "Rahul", "Sneha"];
const batchC = ["John", "Sam", "David"];

// Combine batchA and batchB.
console.log("Combine batchA and batchB.");
const combined=batchA.concat(batchB);
console.log(combined);

// Combine all three batches.
console.log("Combine all three batches.");
const all_three=combined.concat(batchC);
console.log(all_three);

// Add "Chandhu" to the combined array using concat() without modifying the original arrays.
console.log("Add Chandhu to the combined array");
const add_new_value=all_three.concat("Chandhu");
console.log(add_new_value);

// Print the total number of students.
console.log("Print the total number of students.");
console.log(all_three.length);

// Check whether the original arrays remain unchanged.
console.log("Check whether the original arrays remain unchanged.");
console.log(batchA);
console.log(batchB);
console.log(batchC);


// Challenge 05: Mixed Array Methods
// Scenario: Online Shopping Cart
const shopping_cart = ["Laptop", "Mouse", "Keyboard", "Monitor"];

// Add "Webcam" at the end.
shopping_cart.push("Webcam");
console.log(shopping_cart);

// Remove "Mouse" from the cart.
shopping_cart.splice(1,1);
console.log(shopping_cart);

// Add "Mobile" at the beginning.
shopping_cart.unshift("Mobile");
console.log(shopping_cart);

// Replace "Monitor" with "Smart Watch".
shopping_cart.splice(3,1,"Smart Watch");
console.log(shopping_cart);

// Create a separate array containing only the first three products.
const first_three_products=shopping_cart.slice(0,3);
console.log(first_three_products);

// Create a new array by combining the cart with ["USB Cable", "Speaker"].
const combining_array=["USB Cable", "Speaker"];
console.log(shopping_cart.concat(combining_array));

// Another way
shopping_cart.push("USB Cable", "Speaker");
console.log(shopping_cart);