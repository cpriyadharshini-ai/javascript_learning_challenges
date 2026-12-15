// 1. Select the heading.
const heading=document.querySelector("#heading");
// 2. Select the button.
const btn=document.querySelector("#changeBtn");
// 3. Add a "click" event using addEventListener().
// 4. When the button is clicked, change the heading to "I Learned Click Events!".
btn.addEventListener("click", function(){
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