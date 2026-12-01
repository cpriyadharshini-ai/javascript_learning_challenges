# JavaScript Arrays – Learning & Practice

This folder contains my JavaScript Array learning journey, including array fundamentals, built-in methods, searching, sorting, iteration methods, and hands-on coding challenges.

My goal is to strengthen my JavaScript problem-solving skills through practical examples and consistent coding practice.

---

## 📚 Topics Covered

### 1. Array Basics

- Creating arrays
- Accessing array elements using indexes
- Modifying array elements
- Finding array length using `length`
- Accessing first, middle, and last elements
- Creating empty arrays
- Adding elements using indexes
- Iterating through arrays using loops
- Calculating the sum of array elements

### 2. Array Constructor

- Creating arrays using the `Array()` constructor
- Understanding array creation and initialization

### 3. Array Methods

| Method | Description |
|---|---|
| `push()` | Adds elements to the end of an array |
| `pop()` | Removes the last element |
| `unshift()` | Adds elements to the beginning |
| `shift()` | Removes the first element |
| `splice()` | Adds, removes, or replaces elements |
| `slice()` | Extracts a portion of an array |
| `concat()` | Combines two or more arrays |
| `with()` | Returns a new array with an element replaced |

**Important concepts:**
- `push()`, `pop()`, `shift()`, `unshift()`, and `splice()` modify the original array.
- `slice()` and `concat()` return new arrays.
- `with()` returns a new array without modifying the original.

### 4. Array Searching Methods

| Method | Description |
|---|---|
| `find()` | Returns the first element that satisfies a condition |
| `findIndex()` | Returns the index of the first matching element |
| `indexOf()` | Returns the index of a specified element |
| `includes()` | Checks whether an array contains a specified element |

**Important concepts:**
- `find()` returns `undefined` if no matching element is found.
- `findIndex()` and `indexOf()` return `-1` if no match is found.
- `includes()` returns `true` or `false`.
- Understanding callback functions and arrow functions.

### 5. Array Sorting Methods

| Method | Description |
|---|---|
| `sort()` | Sorts the elements of an array |
| `toSorted()` | Returns a new sorted array |

**Sorting examples:**

```javascript
const numbers = [40, 100, 1, 5, 25, 10];

// Ascending order
numbers.sort((a, b) => a - b);

// Descending order
numbers.sort((a, b) => b - a);

// Non-mutating sorting
const sortedNumbers = numbers.toSorted((a, b) => a - b);
```

**Important concepts:**
- Understanding the compare function.
- Ascending and descending order.
- `sort()` modifies the original array.
- `toSorted()` creates a new sorted array.

### 6. Array Iteration Methods

#### A. forEach()

- Executes a callback function for every array element.
- Used for printing elements and performing operations.
- Can calculate totals and counts using external variables.
- Does not return a new array.

```javascript
const numbers = [10, 20, 30, 40];

numbers.forEach(num => {
    console.log(num);
});
```

#### B. map()

- Executes a callback function for every array element.
- Returns a new array.
- Used to transform array elements.
- Can extract object properties.
- Supports conditional transformations.
- Can create new objects using the spread operator.

**Basic example:**

```javascript
const numbers = [5, 10, 15, 20];

const doubled = numbers.map(num => num * 2);

console.log(doubled);
```

**Working with objects:**

```javascript
const students = [
    { id: 101, name: "Arun", marks: 85 },
    { id: 102, name: "Priya", marks: 92 },
    { id: 103, name: "Kavin", marks: 45 }
];

const nameAndResult = students.map(student => ({
    name: student.name,
    result: student.marks >= 50 ? "Pass" : "Fail"
}));

console.log(nameAndResult);
```

**Updating objects without modifying the original array:**

```javascript
const updatedMarks = students.map(student => ({
    ...student,
    marks: student.marks + 5
}));

console.log(updatedMarks);
```

---

## 🧠 Important JavaScript Concepts Practised

- Callback functions
- Arrow functions
- Implicit and explicit return
- Conditional statements inside callbacks
- Ternary operator (`? :`)
- Template literals
- Object property access
- Spread operator (`...`)
- Array mutation vs non-mutation
- Returning new arrays
- Array references

---

## 💻 Practice Challenges

My practical exercises include:

- Student details management
- Shopping cart operations
- Employee salary calculations
- Product searching
- Skill searching
- Sorting marks and salaries
- Student marks analysis
- Pass and fail result generation
- Department-based student analysis
- Scholarship eligibility calculations
- Updating employee salaries
- Transforming object arrays using `map()`

---

## 🚀 Upcoming Topics

- [ ] `filter()`
- [ ] `reduce()` – in-depth practice
- [ ] `reduceRight()`
- [ ] `some()`
- [ ] `every()`
- [ ] `findLast()`
- [ ] `findLastIndex()`
- [ ] `entries()`
- [ ] `keys()`
- [ ] `values()`
- [ ] Array references
- [ ] `const` with arrays
- [ ] Advanced array coding challenges

---

## 🎯 Learning Goal

My goal is to become confident in JavaScript arrays, understand how built-in methods work, improve logical thinking, and apply these concepts in real-world projects and React development.

**Learning by coding. Practising by building. Improving every day!** 🚀

