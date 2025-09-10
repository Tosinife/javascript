//numbers

// let age = 30; //An Integer

// let price = 19.99; //A floating-point number

// console.log(2 + 3);

// let total1 = age + price
// console.log(total)

// console.log(5 - 2);

// console.log(5 / 2);

// console.log(5 * 2);

// console.log(5 % 2);

// console.log(5 ** 2);

// //Boolean...start with is

// let isStudent = true; //A boolean value

// //undefined...no value assigned to it

// let number; //undefined

// //Null...must be empty

// let emptyValue = null; //An explicit null value

// //object

// let person = {
//     firstName:"john",
//     age: 30,
//     isStudent: true,
// }

// //symbols

// const uniqueSymbol = Symbol("description")

// //strings..always inside a quotation

// let lastName = "alice"

// let firstName2 = "bola"

// console.log(lastName + firstName2)// result is alicebola, to put a space inbtw 

// console.log(lastName + " " +firstName2)

// //lenght

// console.log(lastName.length)

// console.log(firstName2.length)

// console.log("firstName2".length) //this one is not the same as the first one as this is inside a string

// //slice...count from 0,, and it check from the spaces
// console.log(firstName2.slice(0,1))
// console.log(firstName2.slice(1,3))

// //toUpperCase and toLowercase
// console.log(lastName.toUpperCase())//capitalize all
// console.log(lastName.toLowerCase())//makes them in small letter

// //type of..to know the type of value it islike number, object, undefined etc

// console.log(typeof(person)) //object

// console.log(typeof(age))  //number

// let num1= 3
// let num2= 3
// let num5= 5

// console.log(num1==num2)

// let num3= 4
// let num4= "4"

// console.log(num3===num4)
// //=== is more stricter than ==, it does not just check the number but also checks for other properties ( value and data type)

// //! means not :!= not equals to
// console.log(num1!=num2)
// console.log(num3 !== num4)

// console.log(num1 > num2)
// console.log(num3 < num4)

// console.log(num1 >= num2)
// console.log(num3 <= num4) // once one of the property is met, the answer will run as true


// console.log("glow" > "glee")
// //it will keep reading and checking if anyof the alphabet is greater than the other.eg o is greater than e as e is 5th while o is 15th

// //when comparing a scrpt to a number, javascript conveert the string to a number

// console.log(num1 == num2)
// console.log(num3==num4)// this return true because in javascript the string is converted to a number because we are compareing it to a number

// //and, or and not are logical operator

// console.log(num1 == num2 && num2 == num5) //omly return true if both logic are true

// //for or ||, only one operator needs to be true
// console.log(num1 == num2 || num2 == num5)

// //not returns the opposite of what ever is in the log
// console.log( !(num1 == num2 ))



// //if statement

// let year =2003

// //if (year == 2003) {
// //console.log("Yes! This is 2003") //we only get this output if the condition inside the if bracket is met 
// //}

// if (year > 2003){
//     console.log("no!")// note that it will not bring out result if the answer is false
// }
// //else if statement....note that in the combination, else statement is always the last thing
// else if( year< 2003){
// console.log("yes!")
// }

// else{//else
//     console.log(" we aare in 2003")
// } 

// //tenary operator

// const isRaining = false //true

// const weatherMessage = isRaining? "Remember to take an umbrella": "enjoy your day"
// // if the condition is true, it will take the value after the question make else the second value
// console.log(weatherMessage)


// //break terminate the loop when a spacific conditon is satisfied
// for (let i = 0; i <= 10; i++) {
//    if(i === 5) {
//     console.log("found the number 5")
//     break   //break with break out of the loop when you find the number it is looking for
// }
// console.log("current number" + i)
// }

// //continue
// for (let i = 0; i <= 10; i++) {
//    if(i === 5) {
//     console.log("found the number 5")
//     continue  //it break the current iteration where the number comes in but it continue after then
// }
// console.log("current number" + i)
// }

// //for loop (multiplication)
// let numb = 9

// for(let i = 1; i <= 25; i++){ //i++ is showing the increment level that you want
//     console.log(`${numb} x ${i} = ${numb*i}`)
// }

// //for loop (all even number btw a particular number)
// //i+=2 is equivalent to i = i+2

// for (let i= 2; i<= 1000; i = i+2){ 
//     console.log(i)
// }

// //while loop

// let i=1;

// while (i <= 1000) {
//     if(i % 2 != 0){
//      console.log(i)
//     }
//     i++
// }

//function
//allow you to use your it more than once

// function function_name(parameter1, parameter2) {
//     //code to be executed 
//     return parameter1 + parameter2  //return will bring the result of theparameter in the terminal
// }
// function_name(parameterValue1, parameterValue2)


// function subtract(x,y){
   
//     let randomNumber = 5
//      return x - y + randomNumber //local variable has to be decleared inside the funtion_in the coli bracket, if not java will not read it
// }

// let total = subtract(2, 3)

// console.log(total)

// let minus = subtract(8, 3)

// console.log(minus)


// let randomNumber = 5 // this is decleared outside of the function because it is an outer variable

// function subtract(x,y){
//      return x - y + randomNumber //local variable has to be decleared inside the funtion_in the coli bracket, if not java will not read it
// }
// console.log(randomNumber)
// let total = subtract(2, 3)

// console.log(total)

// let minus = subtract(8, 3)

// console.log(minus)


// let randomNumber = 5 

// function subtract(x,y = 20){
//      return x - y + randomNumber 
// }

// let total = subtract(3) //this automatically picks up the default value added

// console.log(total)

// let minus = subtract(8, 3) //it over ride the default value here because a value has been added to it

// console.log(minus)


// function getSalesPrice(originalPrice, discount){
//     const salesPrice = originalPrice-(originalPrice*discount/100)
//     return salesPrice
// }
// const salesPrice = getSalesPrice(100,20)
// console.log(salesPrice)

function checksCharacters(word, lengthOfTheWord){
    if(lengthOfTheWord != word.length){
        console.log(`the number provided is not equal to the lenght of string: ${word} `)
    }
    console.log("the number provided is equal to the lenght of he word")
}
 checksCharacters("js",3)
checksCharacters("js",2)