const a: string = "developer"; // string, now we assign number or other to the string it will give error

const b: number = 456;

const c: Array<number> = [1,2,3]; //array of numbers and arrays contain of same data type
const d: number[] = [1,2]; // array of numbers/others can be written like this as well


const e: [number, string] = [1, "hi"] // tuple is a array like data type in which you can store multiple data types of fixed lenght and fixed position(that is here in this example the number type is in first position so in rhs the number should be in first position otherwise it will throw an error)

// Void - used when a function returns nothing

function greet(name: string): void{
    console.log("hello " + name);
}
greet("cat");

// any return type

function greets(name: string): string{
    return "hello " + name
}
console.log(greets("dog"));

// never - when a function never successfully return to its caller

function showError(data:string): never{
    throw new Error(data);
}
// showError("Error occured!");

// passing an object to function

/* const user = {
    username: "karthik",
    age: 24,
    isMale: true
}

function details(data:{username:string, age: number, isMale: boolean}): void{
    console.log("Welcome " + data.username + " , " + data.age + " , " + (data.isMale?"Male":"Female"))
}

details(user) */

// type - used to create custom data type

type User = {username:string, age: number, isMale: boolean};

const user:User = {
    username: "karthik",
    age: 24,
    isMale: true
}

function details(data:User): void{
    console.log("Welcome " + data.username + " , " + data.age + " , " + (data.isMale?"Male":"Female"))
}

details(user)

// any 

let val: any = "kar";
console.log(val.toUpperCase());

// val = 23
// console.log(val.toUpperCase());
// this will give runtime error that value is not a string, so in "any" you can assign any valid data type.

// unknown 


let value: unknown = "karthik";
// console.log(value.toUpperCase());  this will give inline error that you are not checking the type of the data which is assigned to variable "value"

if(typeof value === "string"){
    console.log(value.toUpperCase());
}