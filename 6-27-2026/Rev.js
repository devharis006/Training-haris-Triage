// ===============variables===================

//  We use let for changing value while const for never change 
// let name = "haris"
// console.log(name)
// const pi = 3.14
// console.log(pi)

// let score = 20
// score = 25
// console.log(score)

// let a = 10
// let b = 20
// let c = 30
// console.log(a,b,c)

// const name = "Haris"
// let age = 21
// console.log(name, "is",age,"year old")
const prompt = require('prompt-sync')()

// const name = prompt("Enter your name ")
// let age = prompt("Enter your age")
// console.log("My name is ",name)
// console.log("i am",age,"years old")

// let a = Number(prompt("Enter the value of a: "))
// let b = Number(prompt("Enter the value of b: "))
// console.log("The sum of a and b is: ",a+b)


// ==============Control Flow======================


// let age = Number(prompt("Enter your age: "))
// if (age > 18){
//     console.log("You are eligible to vote: ")
// }


// let age = Number(prompt("Enter your age: "))
// if (age >= 18){
//     console.log("You are eligible to vote: ")
// }
// else{
//     console.log("You cannot vote: ")
// }


// let age = Number(prompt("Enter your age: "))
// if(age >= 18){
//     console.log("Adult: ")
// } else if (age <= 14){
//     console.log("Teen: ")
// } else{
//     console.log("child")
// }


// let marks = Number(prompt("Enter your marks: "))
// if (marks >= 80){
//     console.log("Grade A: ")
// } else if (marks >=70 && marks < 80){
//     console.log("Grade B: ")
// } else if(marks >= 50 && marks <70){
//     console.log("Grade C: ")
// }else{
//     console.log("Fail ")
// }


// const username = "Haris Khan"
// const password = 11201

// const entered_Username = prompt("Enter Username ")
// const entered_Password = Number(prompt("Enter your password "))

// if(entered_Username === username && entered_Password === password){
//     console.log("Login Succesfully ")
// }else{
//     console.log("Jis rastay peh tum chal rahay ho ye ghalat rasta hy beta ")
// }


// =============================Break========================


// let fruit = "apple";

// switch (fruit) {
//     case "banana":
//         console.log("Yellow");
//         break;

//     case "apple":
//         console.log("Red or Green");
//         break;

//     case "orange":
//         console.log("Orange");
//         break;

//     default:
//         console.log("Unknown fruit");
// }




// ===================================Function===================================


//  ___________function declaration____________

// function greet(){
//     console.log("Asalamoalikum ")
// }
// greet()

// function Lang(){
//     console.log("Welcome to JS")
// }
// Lang()

// function add(x,y){
//     return x+y
// }
// let sum = add(10,40)
// console.log(sum)



// ____________Function with parameters___________

// function h(name){
//     console.log(name)
// }
// h("Haris "+"khan")
// h("Marwat ")

// function add(a,b){
//     console.log(a+b)
// }
// add(3,7)



// =============================Object================================



// const student = {
//     name : "Haris ",
//     age : 21,
//     city : "Islamabad ",
//     lang : "JavaScript "
// }
//  console.log(student)
//  console.log(student.age)
//  console.log(student["name"])
// let key = "city"
// console.log(student[key])
// student.age = 22
// student.city = "Lakki Marwat "
// console.log(student)
// delete student.lang
// console.log(student)
// student.type = "Simple "
// console.log(student)


// const student = {
//     name:"Ali ",
//     age: 18,
//     city:"Bannu ",
//     intro (){
//         console.log("My name is ",this.name)
//     }
// }
// student.intro()
// student.garde = "A"
// console.log(student)

// ======================================Array===============================================


let fruits = ["apple","mango","orange"]
// console.log(fruits[1])
// fruits[2] = "graps"              // replace ele with following index
// console.log(fruits)
// fruits.pop()                    // remove ele from end
// console.log(fruits)
// fruits.push("graps")           // add ele to end
// console.log(fruits)
fruits.unshift("banana ")
console.log(fruits)
fruits.shift("orange ")
console.log(fruits)