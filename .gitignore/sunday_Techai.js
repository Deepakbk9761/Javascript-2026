// function, map, find,filter,reduce, object destructoring, arrow function, spread operator, 
// we are move into the Advance topic of js.
// api data fetch, asynchornous and synchoronous (real world problem).
// client and server side connection helps
// let movies={
//     name="KGF",
//     genre="Action",
//    releasedYear=2003
  
// };
// let newMovies={
//     name="OMG",
//     genre="love story",
//     releasedpublishedYear=2026
// };
// let allMovies={movies, ...newMovies}
// console.log(allMovies);
// ---------------------------synchronous--------------------- 
// console.log("start");
// console.log("Middle");
// console.log("end");

// ----------------------------set timeout-------------------
// console.log("start");
// setTimeout(() => {
//   console.log("Middle");  
// },2000);
// console.log("end");

// ------------------------------async and await--------------------------
// async function greet() {
//   return  "Namaste";
    
// }

// greet().then ((data) => {
//     console.log(data)
// }) //Namaste

// ------------------------------await-----------------
// await pauses execution until a promise is resolved. and always used in async function
// async function sum(a,b){
//     setTimeout(()=>{
//         const sum = a+b;
//         return sum; 
//     },2000)
// };

// async function main(){
//     // const ourSum=sum(2,4);
//     const ourSum=await sum(2,3)
//     console.log(ourSum);   
// }
// main();//function call.   promise{undefined}


// async function main(){
//     return new Promise(resolve =>{
//         setTimeout(()=>{
//             resolve ("Data Loaded")
//     },2000)
//     })
// }

// async function loadData(){
//     const result=await main()
//     console.log(result);   //Data Loaded.
// }
// loadData()




// --------------------------API--------------Real world problem--------------------
// --------------------------------steps:--------------
// 1.await fetch(url) request data from server
// 2.await response.json() convert response into js object


// async function getUser(){
//     const response=await fetch("https://jsonplaceholder.typicode.com/users"); //const variable name=
//     const users = await response.json();
    

//     console.log(users);
// }
// getUser()
// find the only email form this ulr to all person
// async function getUser(){
//     const response=await fetch("https://jsonplaceholder.typicode.com/users"); //const variable name=
//     const users = await response.json();
//     const emails = users.map(user => user.email);
//     //  const id = users.map(user => user.id);
//     //  return id
//      return emails
//     }
// getUser().then(allEmails=>{
//     console.log("All emails are:",allEmails); // All emails are:
    
// })

async function getUser(){
    const response=await fetch("https://jsonplaceholder.typicode.com/users"); //const variable name=
    const users = await response.json();
    users.map(user=>
        console.log(user.email));
    // -----------------------------Another case of map function-------------------------
    // const emails = users.map(user => user.email);
    //  const id = users.map(user => user.id);
    //  return id
     return emails
    // }
getUser()
// .then(allEmails=>{
//     console.log("All emails are:",allEmails); // All emails are:   
}


// find,filter use in 

    



