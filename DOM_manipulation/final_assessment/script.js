// 1. Select the student name using getElementById().
const studentName=document.getElementById("studentName");
// 2. Change the name to your name.
studentName.textContent="Chandrapriyadharshini";
// 3. Select the degree using querySelector().
const degree=document.querySelector("#degree");
// 4. Change it to your degree.
degree.textContent="B.Tech Artificial Intelligence and Machine Learning";
// 5. Select all subjects using querySelectorAll().
const subjects=document.querySelectorAll("#subject");
// 6. Print the number of subjects.
console.log(subjects.length);
// 7. Use forEach() to print all subject names.
subjects.forEach(subject=>{
    console.log(subject.textContent);
});

// 1. Select the tracker div.
const tracker=document.querySelector("#tracker");
// 2. Create three paragraph elements.
const one_para=document.createElement("p");
const two_para=document.createElement("p");
const three_para=document.createElement("p");
/*3. Add these texts:
   - HTML – Completed
   - CSS – Completed
   - JavaScript – In Progress*/
one_para.textContent="HTML - completed";
two_para.textContent="CSS - completed";
three_para.textContent="JavaScript - In Progress";
// 4. Assign a different class to each paragraph using className.
one_para.className="html_class";
two_para.className="css_class";
three_para.className="js_class";
// 5. Append all three paragraphs inside the tracker.
tracker.appendChild(one_para);
tracker.appendChild(two_para);
tracker.appendChild(three_para);
console.log(tracker.textContent);

// 1. Select both divs.
const output1=document.querySelector("#output1");
const output2=document.querySelector("#output2");
// 2. Set the first div's textContent to <h1>Hello Student</h1>.
output1.textContent="<h1>Hello Student</h1>";
// 3. Set the second div's innerHTML to <h1>Hello Student</h1>.
output2.innerHTML="<h1>Hello Student</h1>";
// 4. Observe the browser output.
console.log(output1.textContent);
console.log(output2.textContent);
// 5. Explain the difference between the two outputs in your own words.
/* The difference between both are output1 was used textConntent. It pass as plain text. but the output2 was used
innerHTML. so the h1 behaves like a tag but in textContent it behaves a plain text. */