// Q1
var FirstName = ("Syed Muhammad Taha");
var LastName = (" Kamran");
var FullName = FirstName + LastName;
console.log(FullName);
alert(FullName);

// Q2
let a = "5";
let b = 2;
let result = a + b;
console.log(result);
// Explain:5 ko hamne inverted commas k andar rakha hai isliye woh string ban gaya hai aur jab hamne string aur number ko add kiya to woh 52 aaya 

// Q3
let a = 10;
let b = 5;
let c = ++a + b-- + --b;
console.log(c);
// Explain:a se pehle ++ lagane ka matlab yeh hai k a aik pre increment operator hai pre increment operator hamein real time value update kar k detra hai jabk b-- aik pos decrement operator hai jo updated value nahi deta woh doosri dafa run karne par apni value update karta hai is liye jo hamne variable c ko value di hai us mein ++a ki jaga a ki original value +1 add hojayega phir b-- pos decrement operator hai jo updated value nahi deta is liye us ki jaga b ki original value aayegi phi --b aik pre decrement operator hai jo updated value deta hai matlab original value -1 so, let c= 11+5+4; is ko add karne se naswer 19 aayega

// Q4
var a = "20";// agar ham 20 ko inverted commas mein likhte to woh string ban jata aur jab string number se multiply hota tab bhi 60 answer hi aayega kiyoon k javascript concatenation mein multiply ko priority mein rakhta hai
var b = 3;
var c = a * b;
console.log(c);

// Q5
var a = 3;
var b = a / 3;
console.log(b);

// Q6
let student = "Hassan";
let score = 88;
let c = student + " got " + score + " marks in Javascript! page 1 Javascript Homework Assigment";
alert (c);

// Q7
let x = 5;
let y = x++ + ++x - --x;
console.log(y);
// x++ aik post increment operator hai jo updated value nahi deta jab k ++x aik pre increment operator hai jo updated value deta ha aur orginal value mein 1 add kardeta hai 1+5=6 jab k --x aik pre decrement operator hai jo updated value deta hai aur original value mein -1 kaedeta hai
// y = 5 + 6 - 5 = 6

// Q8
// 1
// var Full Name; //Wrong
// var FullName; //right because name cannot contain white spaces
// // 2
// var FullName!; //Wrong because name cannot containe special characters
// var FullName$; //Right $ sign allowed
// var FullName_; //Right _ allowed

// Q9
var perfume = 2500;
var Quantity = 4;
var Bill = perfume * Quantity + "PKR";
alert(Bill);

// Q10
var a = 2;
var b = 4;
var c = a++ + --a - b++ ;
console.log(c)
//a++ aik post increment operator hai jo updated value nahi deta jab k --a aik pre decrement operator hai jo updated value deta hai aur original value mein se -1 kardeta hai= 2+1=3 jab k 3 + b++ mein jab add hoga to jo pehle a++ operator lagaya tha us ka 1 baad mein add hoga 3+1-4=0

// Bonus: What will be the output of the following code and why?
let msg = "Total: " + (5 + 5) * 2;
alert(msg);
// Answer hoga Total:20