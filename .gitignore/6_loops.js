//for(initialization; condition; iteration){
// code is executed;
// }

// ----------------------------------------------Traditional way to use loops----------------------------------------
// let arr=new Array(5);
// arr[0] = 50;
// arr[1] = 40;
// arr[2] = 30;
// arr[3] = 20;
// arr[4] = 10;

// let i;
// for (i=0; i<=5; i++){//forward tracking
// -------------------------------Another case---------------------------
// for (i=0, i< arr.length, i++){
//    console.log(arr[i]); 
// }
//     console.log(arr[i]);
    
// }

// for (i=4; i>=0; i--){//Back tracking

// -------------------------------------------// other------------------------- 
// for (i=arr.length-1; i>=0; i--){
//     console.log(arr[i]);
    
// }





// ----------------------------------------------------------Modern way use the loop-----------------------------------
// syntax: for(of arr)   //it is only forward tracking not in backtracking

let arr=new Array(5);
arr[0] = 50;
arr[1] = 40;
arr[2] = 30;
arr[3] = 20;
arr[4] = 10;

for(let x of arr){
    console.log(x);
    
}