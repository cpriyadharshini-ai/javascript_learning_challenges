// Challenge 01 – Object Modification
const my_details = {
    name: "Chandrpriyadharshini C",
    age: 20,
    degree: "B.Tech",
    college: "Saveetha Engineering College, Chennai",
    graduation_year: 2027
};
// Add a property email with your email address.
console.log("Add a property email");
my_details.email="priyadharshinibose86@gmail.com";
console.log(my_details);
// Add a property skills with value "HTML, CSS, JavaScript".
console.log("Add a property skills");
my_details.skills="HTML, CSS, JavaScript";
console.log(my_details);
// Update your age to 21.
console.log("Update your age to 21");
my_details.age=21;
console.log(my_details);
// Update your degree to "B.Tech Artificial Intelligence and Machine Learning".
console.log("Update your degree");
my_details.degree="B.Tech Artificial Intelligence and Machine Learning";
console.log(my_details);
// Delete the skills property.
console.log("Delete the skills property");
delete my_details.skills;
// Print the final object.
console.log(my_details);

// Challenge 02 – Nested Objects
/*Create an object called student with these properties:
- name: "Priya"
- age: 20
- degree: "B.Tech AIML"
- address:
  - city: "Chennai"
  - state: "Tamil Nadu"
  - country: "India"
- college:
  - name: "Saveetha Engineering College"
  - year: 2027*/
const student={
    name: "Priya",
    age: 20,
    degree: "B.Tech AIML",
    address: {
        city: "Chennai",
        state: "Tamil Nadu",
        country: "India"
    },
    college: {
        name: "Saveetha Engineering College",
        year: 2027
    }
};
// 1. Print the student's name.
console.log(student.name);
// 2. Print the city using dot notation.
console.log(student.address.city);
// 3. Print the state using bracket notation.
console.log(student["address"]["state"]);
// 4. Print the college name.
console.log(student.college.name);
// 5. Print the graduation year.
console.log(student.college.year);
// 6. Update the city to "Bangalore".
student.address.city="Bangalore";
// 7. Add pincode: 600077 inside the address object.
student.address.pincode=600077;
console.log(student);