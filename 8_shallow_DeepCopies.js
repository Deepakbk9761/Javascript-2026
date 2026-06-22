// --------------------------------------shallow copies and deep copies.------------------

// shallow copies=New box, same items inside

// let originalObj={
//     name:"Deepak",
//     age:23,
//     Address: {city:"Kathmandu"},
// };
// console.log(originalObj);//it gives the object of above 


// let shallowCopy={...originalObj}

// console.log(shallowCopy);//it copies the original object as is it.

// originalObj.Address.city='pokhara'

// console.log(shallowCopy.Address.city);

//-------------------------------shallow copy -----------------spread operator and slice used ---------- 
// -----------------------------Actually spread and slice operator created shallow copy-------------------------

// let arr1=[10,20,30,40]
// console.log(arr1);            //[10,20,30,40]

// let arr2=[...arr1];          //spread operator syntax = [...variable name];
// console.log(arr2);

// arr1.push(12);              //[ 10, 20, 30, 40, 12 ]
// console.log(arr1);

// ------------------------------------------NOte-------------------------------------
// if i try to modify arr1 i proved that when arr 1 gets modify , arr2 doesn't change  and vice versa.
// console.log(arr2);         //[ 10, 20, 30, 40 ]

// -----------------------------slice---------------- just change spread into slice-------------


// let arr1=[10,20,30,40]
// console.log(arr1);
// let arr2=arr1.slice();        //spread operator syntax = [...variable name];
// console.log(arr2);
// arr1.push(12);              //[ 10, 20, 30, 40, 12 ]
// console.log(arr1);
// console.log(arr2)


// --------------Question---------------------how can you shallow copy from this array------------
// let arr1=[[10,20],[30,40]]; 
// console.log(arr1);
// let arr2=arr1.slice();
// let arr2=[...arr1];
// console.log(arr2);



// how do you push 99 in arr[1]
// let arr1=[[10,20],[30,40]]; 
// console.log(arr1);
// let arr2=arr1.slice();
// arr1[1].push(99);
// console.log(arr1);//[ [ 10, 20 ], [ 30, 40, 99 ] ]



// ----------------------------------------------------Deep copies-------------------------------------------
// for deep copies we use structuredClone() function
// if i try to modify arr1 i proved that when arr 1 gets modify , arr2 also everything change.
let arr1=[[10,20],[30,40]];
arr1[1].push(99);
console.log(arr1);


let arr2=structuredClone(arr1)
console.log(arr2);





