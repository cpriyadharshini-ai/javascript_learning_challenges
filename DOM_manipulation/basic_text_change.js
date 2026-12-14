/*1. Select the heading using getElementById().
2. Change "Your Name" to your actual name.
3. Select the paragraph using getElementById().
4. Change "Your Course" to "B.Tech Artificial Intelligence and Machine Learning".
5. Print both selected elements using console.log().*/
const myname=document.getElementById("name");
const degree=document.getElementById("degree");
myname.textContent="Chandrapriyadharshini";
degree.textContent="B.Tech Artificial Intelligence and Machine Learning";
console.log(myname.textContent);
console.log(degree.textContent);

// 1. Select the heading using querySelector() and print it.
const title=document.querySelector(".title");
console.log(title.textContent);
// 2. Select the first paragraph using querySelector().
const first_paragraph=document.querySelector(".subject");
console.log(first_paragraph.textContent);
// 3. Select all paragraphs using querySelectorAll().
const all_para=document.querySelectorAll(".subject");
// 4. Print the total number of paragraphs.
console.log(all_para.length);
// 5. Use forEach() to print every paragraph's text.
all_para.forEach(para=>{
    console.log(para.textContent);
});
// 6. Change the heading text to "Welcome to DOM Manipulation!".
title.textContent="Welcome to DOM Manipulation!";
console.log(title);

// 1. Select the learning div.
const learning=document.querySelector("#learning");
// 2. Create a new <p> element.
const newPara=document.createElement("p");
// 3. Add the text "HTML Completed".
newPara.textContent="HTML completed";
// 4. Append that paragraph inside the div.
learning.appendChild(newPara);
// 5. Create another <p> element.
const another_para=document.createElement("p");
// 6. Add the text "CSS Completed".
another_para.textContent="CSS Completed";
// 7. Append it inside the same div.
learning.appendChild(another_para);
console.log(learning);
// 6. Add the text "JS Completed".
const js_para=document.createElement("p");
js_para.textContent="JS completed";
learning.appendChild(js_para);
// Give each paragraph a different CSS class using className.
newPara.className="html_completed";
another_para.className="css_completed";
js_para.className="js_completed";