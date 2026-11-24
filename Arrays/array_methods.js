// Find the largest number in an array.
const array=[12,24,3,35,46,57,50];
let large=array[0];
for(let i=0;i<array.length;i++){
    if(array[i]>large){
        large=array[i];
    }
}
console.log("The largest number in an array is ",large);


// Remove the first and last elements.
array.shift();
array.pop();
console.log("Remove the first and last elements");
console.log(array);

// Find whether "JavaScript" exists in an array.
const language=["Java", "Python", "C", "C++", "JavaScript"];
const searching_item="JavaScript";
console.log(language.includes(searching_item));


// Find the first number greater than 50.
const num_arr=[23,56,45,67,32];
for(let i=0;i<num_arr.length;i++){
    if(num_arr[i]>50){
        console.log(`The first number greater than 50 is ${num_arr[i]} in index ${i}`);
        break;
    }
}

// Find the index of "React".
const languages=["Java", "Python", "C", "C++", "React"];
console.log(languages.indexOf("React"));

// Find the first even number in an array using find().
const list=[1,2,3,4,5,6,7,8];
const even_num=list.find(num=>num%2==0);
console.log(even_num);

// Find the index of the first number greater than 40 using findIndex().
const list_num=[23,45,67,89,90,87,65,43];
const greater_number=list_num.findIndex(num=>num>40);
console.log(greater_number);

// Check whether all numbers are positive using every().
const positive_num=list_num.every(num=>num>0);
console.log(positive_num);