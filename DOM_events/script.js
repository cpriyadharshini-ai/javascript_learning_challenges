// 1. Select the heading.
const heading=document.querySelector("#heading");
// 2. Select the button.
const changeBtn=document.querySelector("#changeBtn");
// 3. Add a "click" event using addEventListener().
// 4. When the button is clicked, change the heading to "I Learned Click Events!".
changeBtn.addEventListener("click", function(){
    heading.textContent="I Learned Click Events!";
});

// 1. Select the heading using querySelector().
const dbl=document.querySelector("#dblclick");
// 2. Select the button.
const dblbtn=document.querySelector("#dblBtn");
// 3. Add a dblclick event using addEventListener().
// 4. Double-click pannumbodhu heading text-ah "I Learned Double Click Events!" nu change pannu.
dblbtn.addEventListener("dblclick", function(){
    dbl.textContent="I Learned Double Click Events!";
});

// 1. Select the h2 using querySelector().
const mouse=document.querySelector("#mouse");
// 2. Add a mouseover event. Change the text to "Mouse Entered!".
mouse.addEventListener("mouseover", function(){
    mouse.textContent="Mouse Entered!";
});
// 3. Add a mouseout event. Change the text to "Mouse Left!".
mouse.addEventListener("mouseout", function(){
    mouse.textContent="Mouse Left!";
});

// 1. Select the h2 using querySelector().
const message=document.querySelector("#message");
// 2. Add a keydown event to document.
// 3. When a key is pressed, change the heading to "You Pressed a Key!".
document.addEventListener("keyup", function(){
    console.log("You Pressed a Key!");
    message.textContent="You Pressed a Key!";
});
document.addEventListener("keydown", function(event){
    console.log(`You Pressed: ${event.key}`);
    message.textContent=`You Pressed: ${event.key}`;
});

// 1. Select the input.
const studentName=document.querySelector("#studentName");
// 2. Select the heading.
const displayName=document.querySelector("#displayName");
// 3. Add an input event.
// 4. Whenever the user types, display their name inside the heading.
studentName.addEventListener("input", function(event){
    displayName.textContent=event.target.value;
});

// 1. Select both elements.
const course=document.querySelector("#course");
const result=document.querySelector("#result");
// 2. Add a change event to the input.
// 3. Display the entered course inside the heading when the change is committed.
course.addEventListener("change", function(event){
    result.textContent=event.target.value;
});

// 1. Select both elements.
const email=document.querySelector("#email");
const status=document.querySelector("#status");
// 2. Add a focus event. Change status to "You are entering email!".
email.addEventListener("focus", function(){
    status.textContent="You are entering email!";
});
// 3. Add a blur event. Change status to "You left the email field!".
email.addEventListener("blur", function(){
    status.textContent="You Left the email field!";
});

// 1. Select the form and heading.
const form=document.querySelector("#myForm");
const message1=document.querySelector("#message1");
// 2. Add a submit event.
// 3. Prevent the default form submission.
// 4. On submission, display "Form submitted successfully!".
form.addEventListener("submit", function(event){
    event.preventDefault();
    message1.textContent="Form submitted successfully!";
});
// 5. Add a reset event.
// 6. On reset, display "Form has been reset!".
form.addEventListener("reset", function(){
    message1.textContent="Form has been reset!";
});

// 1. Select the button and heading.
const myBtn=document.querySelector("#myBtn");
const output=document.querySelector("#output");
// 2. Add a click event to the button.
// 3. Display the event type inside the heading using event.type.
// 4. Display the clicked element's ID in the console using event.target.id.
myBtn.addEventListener("click", function(event){
    output.textContent=event.type;
    console.log(event.target.id);
});

/*Create an input field and display these two values in the console:
1. event.target
2. event.target.value
Use an input event.*/
const myInput=document.querySelector("#myInput");
myInput.addEventListener("input", function(event){
    console.log(event.target);
    console.log(event.target.value);
});

/*1. Select all three elements.
2. Attach a click event to each element.
3. Print these messages:
   - "Outer Div"
   - "Inner Div"
   - "Button Clicked"*/
const btn=document.querySelector("#btn");
const inner=document.querySelector("#inner");
const outer=document.querySelector("#outer");
btn.addEventListener("click", function(){
    console.log("Button Clicked");
});
inner.addEventListener("click", function(){
    console.log("Inner Div");
});
outer.addEventListener("click", function(){
    console.log("Outer Div");
});

const outer1=document.querySelector("#outer1");
const inner1=document.querySelector("#inner1");
const btn1=document.querySelector("#btn1");
const btn2=document.querySelector("#btn2");
// 1. Add a capturing event listener to outer. Print "Outer Capturing".
outer1.addEventListener("click", function(){
    console.log("Outer Capturing");
},true);
// 2. Add a bubbling event listener to inner. Print "Inner Bubbling".
inner1.addEventListener("click", function(){
    console.log("Inner Bubbling");
});
// 3. Add a click event listener to btn1. Print "Button Clicked".
btn1.addEventListener("click", function(){
    console.log("Button clicked");
});
// 5. Use event delegation on inner to handle both buttons. Print the clicked button's text.
inner1.addEventListener("click", function(event){
    if(event.target.tagName==="BUTTON"){
        console.log(event.target.textContent);
    }
});
// 4. Use stopPropagation() inside the btn1 event listener.
btn1.addEventListener("click", function(event){
    event.stopPropagation();
    console.log("Button clicked");
});

// 1. Select the form.
const studentForm=document.querySelector("#studentForm");
// 2. Select both input fields.
const studentname=document.querySelector("#studentname");
const studentEmail=document.querySelector("#studentEmail");
// 3. Add a submit event.
// 4. Use event.preventDefault().
// 5. Print the student's name and email in the console using .value.
const studentIntern=document.querySelector("#studentIntern");
const message2=document.querySelector("#message2");
studentForm.addEventListener("submit", function(event){
    event.preventDefault();
    if(studentname.value.trim()==="" && studentEmail.value.trim()===""){
        message2.textContent="Form not filled";
    }
    else if(studentname.value.trim()===""){
        message2.textContent="Name is required";
    }
    else if(studentname.value.trim().length<3){
        message2.textContent="Name must contain at least 3 characters"
    }
    else if(studentEmail.value.trim()===""){
        message2.textContent="Email is required";
    }
    else if(!studentEmail.value.includes("@")){
        message2.textContent="Email must contain @";
    }
    else if(Number(studentIntern.value)<=0){
        message2.textContent="Salary must be greater than 0";
    }
    else{
        message2.textContent="Form submitted successfully";
    }
});