// javascript is a programming language. we use it to give instructions to the computer.

// js is dynamically typed language.Beacause
// 1. data types are associated with values, not variable
// 2.data types checking happens at runtime.


// alert("Hello Deepak! your website is going to be llm")
// console.log("Welcome to our website.");
// console.log() : is a fundamental debugging tools in js.

//----------------------------------------- VARIABLES:---------------------------------------
// name="Deepak";
// age=24;
// Number=34;
// console.log(Number)
// console.log(name)
let a=5;
let b=10;
console.log("The sum of a and b is:", a+b);

// ---------------------------------------NUll: Intentionally set by the developer to indicate "no value" or "empty".-----------------------
// let x=null;
// console.log(x); 

// let name = null;
// console.log(name); // null

//--------------------------------------undefined: A variable is declared but no value has been assigned to it.-------------------------- 
// JavaScript automatically sets it to undefined.
// let name;
// console.log(name);


// ----------------------------------Keyword------------------------------------------------
// let, const and var(var is not used in modern javascript because this is old version)

// ------------------------let can't be update(reassigned)----------------------------------
// let name="Deepak";
// name="sagar";
// let name="raj";

//  --------------------------------when to use const in array-----------------------------------------------
// const is used to declare constant whose values can't be reassigned after initialization.
// const fruits = ["apple", "banana"];
// fruits.push("orange");  // ✅ Allowed (modifying array) push and pop only use in array not in object
// fruits[0] = "mango";    // ✅ Allowed
// fruits = ["grape"];     // ❌ Error (reassigning)

// const data=[ "Apple","Ball","cat"];
// data.push("Hello");
// //how to pop the data from javascript
// console.log(data);

//---------------------------------Use const for ALL arrays unless you need to reassign---------------
// const users = [];
// const products = [];
// const todoList = [];

// we can modify properties, but not reassing
// const person={
// name:"Deepak",
// age:30
// };
// person.age=31;
// person.city="kathmandu";
// console.log(person);
// person = { name: "ram" }; // ❌ Error (reassigning)

//-------------------------------- if we need to push some values into the object we use Array properties.-------------------------
// const data={
// items: []
// };
// data.items.push("A");
// data.items.push("B");
// console.log(data);

// ------------------------------Another example of const and push and pop and splice-----------------------------------
// const data={
//     name:[]
// };
// data.name.push("Deepak","ram","Hari",);
// data.name.push("Ram");
// console.log(data);

const data=["Deepak","ram","Hari"]
// const removed=data.pop();
const removed=data.splice(0,3);//(start, last where, step)
console.log("The removed element is: ",removed);
console.log(typeof removed);// types ie object because we just working on object.
console.log("After removed elements are:",data);