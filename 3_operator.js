// let value=3;
// let negValue=-value;
// console.log(negValue);

// let str1="Hello ";
// let str2="Deepak!";
// let str3= str1+str2;
// console.log(str3);

// console.log(1+1); //2
// console.log("1"+2);//12
// console.log(1+"2"); //12
// console.log("1"+2+2); //122 Because js reads from left to right "this rule is coercion rule"
// whenever the + operator and at least one side is a string js will convert the other side to a string and join together
// console.log(1+2+"2"); //32
    
// console.log(1+2+"2"+2);//322

// ------------Tricky conversion---------
// console.log(+true);//1
// console.log(true);//true
// console.log(+"");//0
// console.log("2"+"2");
// console.log("2"==="2");

// let newValue=5;
// let anotherValue= ++newvalue;
// console.log(anotherValue);

// -------------Assignment  Operator--------------
// let x = 10; // Assigns value 10 to x
// x += 5; // Equivalent to x = x + 5; Now x is 15
// x -= 3; // Equivalent to x = x - 3; Now x is 12
// x *= 2; // Equivalent to x = x * 2; Now x is 24
// x /= 4; // Equivalent to x = x / 4; Now x is 6
// x %= 2; // Equivalent to x = x % 2; Now x is 


// ----------comparison Operator-------------
// console.log(5 == '5');  // Output: true (loose equality, checks value only)
// console.log(5 === '5'); // Output: false (strict equality, checks value and it's type also)
// console.log(10 != 5);   // Output: true (not equal comparison)
// console.log(10 !== '10'); // Output: true (not strictly equal, different types)
// console.log(8 > 5);    // Output: true (greater than comparison)
// console.log(8 < 5);    // Output: false (less than comparison)


// -----------------string concatenation------------------
// let firstName="Deepak";
// let lastName="BK";
// console.log(firstName.length);//to check the length of first name :: 6
// console.log("Full Name is: "+firstName +" " +lastName); //Full Name is: Deepak BK

// ------------------------changing case-------------------
// console.log(firstName.toUpperCase());//DEEPAK
// console.log(lastName.toLowerCase());//bk

//---------------------Extracting Substrings---------------
// console.log(firstName.substring(0,5));//Deepa  it is the portion of string based on index
// position.

// --------------------Formating Number----------------------
// let num=2.6654
// console.log(num.toFixed(2));//2.67 it rounds number to specific number of decimal places.


// ------------------------Math operation------------
// let isNumber=7.5;
// console.log(Math.round(isNumber));//8 round off the number.
// console.log(Math.ceil(isNumber));
// console.log(Math.floor(isNumber));
// console.log(Math.sqrt(isNumber));
// console.log(Math.pow(isNumber));//NaN


//-----------------------------Generating Random Number:
console.log((Math.random() * 10) + 1);// it select itself choose the numeber btn 0 to 1.