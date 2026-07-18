# TypeScript Notes 🚀

> Complete TypeScript revision notes for interviews and quick memorization.

---

# Table of Contents

1. What is TypeScript?
2. Why TypeScript?
3. Installing TypeScript
4. TypeScript Compiler (tsc)
5. tsconfig.json
6. Primitive Types
7. Arrays
8. Tuples
9. Enums
10. Objects
11. Type Alias (`type`)
12. Interface
13. Union Types
14. Literal Types
15. Optional & Readonly Properties
16. Functions
17. Void
18. Never
19. Any
20. Unknown
21. Type Assertions
22. Type Narrowing
23. Generics
24. Difference Cheat Sheet
25. Interview Questions

---

# What is TypeScript?

TypeScript is a **superset of JavaScript**.

It adds:

- Static Typing
- Better IntelliSense
- Compile-time Error Checking
- Better Code Maintainability

It finally compiles into JavaScript.

```
TypeScript
      ↓
   tsc Compiler
      ↓
 JavaScript
```

---

# Why TypeScript?

Without TS

```javascript
let age = "24";
age = true;
age = [];
```

Everything is allowed.

With TS

```typescript
let age: number = 24;

age = "24";
```

Error

```
Type 'string' is not assignable to type 'number'
```

---

# Installation

```
npm install -g typescript
```

or

```
npm install --save-dev typescript
```

Check version

```
tsc --version
```

---

# Why --save-dev?

Development dependency.

Examples

Development

- TypeScript
- ESLint
- Prettier
- Nodemon

Production

- Express
- React
- Axios
- Mongoose

---

# tsc

TypeScript Compiler

```
tsc index.ts
```

Compiles

```
index.ts
      ↓
index.js
```

---

# npx tsc

Uses project's local TypeScript version.

Recommended.

---

# tsconfig.json

Create configuration

```
npx tsc --init
```

Example

```json
{
    "compilerOptions": {
        "target": "ES2020",
        "module": "commonjs",
        "strict": true,
        "rootDir": "./src",
        "outDir": "./dist"
    }
}
```

---

# Primitive Types

```typescript
let name: string = "Karthik";

let age: number = 24;

let isPlaced: boolean = false;

let nothing: null = null;

let value: undefined = undefined;
```

---

# Arrays

```typescript
let numbers: number[] = [1,2,3];

let names: string[] = ["A","B","C"];
```

Alternative

```typescript
Array<number>
```

---

# Tuples

Tuple = Fixed Length + Fixed Types

```typescript
let user: [string, number] = ["Karthik",24];
```

Wrong

```typescript
let user:[string,number]=[24,"Karthik"];
```

Error

---

# Enum

```typescript
enum Role{
    Admin,
    User,
    Guest
}

let role = Role.Admin;
```

String Enum

```typescript
enum Status{
    Success="SUCCESS",
    Error="ERROR"
}
```

---

# Objects

```typescript
let student:{
    name:string;
    age:number;
}= {
    name:"Karthik",
    age:24
}
```

---

# Type Alias

Instead of writing

```typescript
{
name:string;
age:number;
email:string;
}
```

Create

```typescript
type User={
    name:string;
    age:number;
    email:string;
}
```

Use

```typescript
const user:User={
    name:"Karthik",
    age:24,
    email:"abc@gmail.com"
}
```

---

# Interface

```typescript
interface User{
    name:string;
    age:number;
}
```

Difference

| type | interface |
|------|-----------|
| Can create unions | Cannot |
| Can create tuples | Cannot |
| Can represent primitives | Cannot |
| Uses & | Uses extends |

---

# Union Types

```typescript
let id:number|string;

id=10;

id="ABC123";
```

---

# Literal Types

```typescript
type Status="success"|"loading"|"error";
```

Only these values allowed.

---

# Optional Property

```typescript
type User={
    name:string;
    age?:number;
}
```

---

# Readonly Property

```typescript
type User={
    readonly id:number;
}
```

Cannot modify

```typescript
user.id=5
```

Error

---

# Functions

```typescript
function add(a:number,b:number):number{
    return a+b;
}
```

Arrow Function

```typescript
const add=(a:number,b:number):number=>{
    return a+b;
}
```

---

# Void

Means

> Function returns nothing.

```typescript
function greet():void{
    console.log("Hello");
}
```

Flow

```
Start

↓

Print

↓

End
```

---

# Never

Means

> Function never returns.

Example

```typescript
function fail():never{
    throw new Error("Error");
}
```

or

```typescript
function loop():never{
    while(true){}
}
```

Difference

Void

```
Function

↓

Ends
```

Never

```
Function

↓

Never Ends
```

---

# Any

Disables Type Checking.

```typescript
let value:any="Hello";

value=100;

value.toUpperCase();
```

No TS Error

Runtime Error possible.

Avoid using.

---

# Unknown

Safer version of any.

```typescript
let value:unknown="Hello";
```

Wrong

```typescript
value.toUpperCase();
```

Correct

```typescript
if(typeof value==="string"){
    console.log(value.toUpperCase());
}
```

Always narrow the type first.

---

# Any vs Unknown

| any | unknown |
|------|----------|
| No type checking | Type safe |
| Can use directly | Must check type |
| Unsafe | Safe |

---

# Type Assertion

Tell TS the type manually.

```typescript
let value:unknown="Hello";

console.log((value as string).toUpperCase());
```

or

```typescript
console.log((<string>value).toUpperCase());
```

---

# Type Narrowing

Checking type before using.

```typescript
if(typeof value==="string"){
    console.log(value.length);
}
```

Methods

- typeof
- instanceof
- in operator
- Custom Type Guards

---

# Generics

Without Generics

```typescript
function identity(value:any){
    return value;
}
```

With Generics

```typescript
function identity<T>(value:T):T{
    return value;
}
```

Usage

```typescript
identity<number>(10);

identity<string>("Hello");
```

---

# Difference Cheat Sheet

## any vs unknown

| any | unknown |
|------|----------|
| Unsafe | Safe |
| No checking | Must check |

---

## void vs never

| void | never |
|------|--------|
| Ends | Never ends |
| Returns nothing | Never returns |

---

## type vs interface

| type | interface |
|------|------------|
| Primitive ✔ | ✖ |
| Union ✔ | ✖ |
| Tuple ✔ | ✖ |
| Object ✔ | ✔ |

---

## Array vs Tuple

Array

```typescript
number[]
```

Unlimited values.

Tuple

```typescript
[string,number]
```

Fixed values.

---

# Common Interview Questions

### What is TypeScript?

JavaScript + Static Typing.

---

### Why use TypeScript?

- Better Developer Experience
- Early Error Detection
- Better Maintainability
- IntelliSense

---

### Difference between any and unknown?

`any` disables type checking.

`unknown` requires type checking before use.

---

### Difference between void and never?

`void`

Function finishes normally.

`never`

Function never finishes (throws error or infinite loop).

---

### Difference between type and interface?

`type`

- Union
- Tuple
- Primitive
- Object

`interface`

- Mainly Object Shapes
- Supports declaration merging
- Good for classes

---

### What is Type Narrowing?

Checking the type before using it.

Example

```typescript
if(typeof value==="string"){
    console.log(value);
}
```

---

### What is Type Assertion?

Telling TypeScript to treat a value as a specific type.

```typescript
(value as string)
```

---

# Quick Revision (1 Minute)

- TypeScript = JavaScript + Types
- `tsc` = Compiler
- `npx tsc --init` = Creates tsconfig.json
- `type` = Custom reusable type
- `interface` = Object contract
- `union` = `|`
- `tuple` = Fixed array
- `void` = Ends, returns nothing
- `never` = Never returns
- `any` = Disable type checking
- `unknown` = Check type first
- `readonly` = Cannot modify
- `?` = Optional property
- `Generics` = Reusable type-safe code
- Prefer `unknown` over `any`
- Prefer `type` for flexibility and `interface` for object contracts

---

# Memory Tricks 🧠

- **TypeScript** → JavaScript with a safety helmet.
- **type** → Create your own reusable type.
- **interface** → Blueprint for objects.
- **tuple** → Fixed-size array.
- **union (`|`)** → Either this or that.
- **void** → Function finishes without returning a value.
- **never** → Function never finishes normally.
- **any** → "Trust me, don't check."
- **unknown** → "I don't know yet—check first."
- **Generics (`<T>`)** → Write once, work with many types safely.