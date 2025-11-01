# Typescript

## Contents:

- [Intro](#intro)
- [Features](#features)
- [Setup](#setup)
- [Declaration files](#declaration-files)
- [Ts config files](#ts-config-file)
- [Data types in TS](#data-types-in-ts)
  - [Primitive](#primitive-data-types)
    - [number](#number-data-type)
    - [string](#string-data-type)
    - [boolean](#boolean-data-type)
    - [null and undefined](#null-and-undefined)
    - [bigint](#bigint)
    - [symbol](#symbol)
  - [Object](#object-data-types)
    - [Array](#array)
    - [Tuple](#tuple)
    - [Object](#object)
  - [Special](#object-data-types)
    - [any](#any)
    - [unknown](#unknown)
  - [Function](#function-types)
    - [Return types](#return-types)
    - [Param types](#params-types)
    - [never](#never)
  - [Advanced](#advanced-types)
    - [Union](#union---)
    - [Intersection](#intersection---)
    - [Enum](#enum)
    - [Literal Types](#literal-types)
- [Interface](#interface)
  - [Interface in objects](#interface-in-objects)
  - [Interface in functions](#interface-in-functions)
  - [Interface in classes](#interface-in-classes)
  - [Intersection of interfaces](#intersection-of-interfaces)
- [Type](#type)
  - [Type aliasing](#type-aliasing)
  - [Difference between `type` and `interface`](#differences-between-type-and-interfaces)
- [DOM Handling and Typecasting](#dom-handling-and-typecasting)
- [Class](#class)
  - [Access Modifiers](#access-modifiers)
  - [Getters and setters](#getters-and-setters)
  - [`static` keyword](#static-keyword)
- [Type Guards](#type-guards)
- [Generics](#generics)
- [keyOf](#keyof)
- [Index Signatures](#index-signatures)
- [Utility Types(Partial, Required, Readonly, Pick, Omit, Extract, Exclude, NonNullable, Record)](#utility-types)
- [Namespaces](#namespaces)
- [Decorators](#decorators)
- [Typed Promises](#typed-promises)
- [API Calling in TypeScript](#api-calling-in-ts)
- [`satisfies` keyword](#satisfies-keyword)
- [Best Practices](#best-practices)

## Intro

- better version and superset of JS, extra features and functionalities, better for type aware typing
- static typing, improved code maintainibility + intelliSense + define data type, u can redeclare variables using var not using let
- this was intentionally avoided in js for easier and code convenience, but now security and bugs removal uses ts

## Features

- define data type
- interfaces
- decorators
- generics
- namespaces
- type inference
- advanced features

## Setup

- need a tsc, browser doesnt understand ts directly, need js compiled
- install ts using `npm install -g typescript` for global and normal `npm install typescript --save-dev` for installing as a dev dependency in just the project
- run a .ts file by `npx tsc filename.ts` and an equivalent .js file will be created
- its therefor a dev dependency for type aware development of js
- for continuous watching of file, add `--watch` at last
- cant use `name` as its a reserved keyword in ts, present in window object a var named `name`

## Declaration files

- defining types
- no emitted js
- global if no export used, used for ambient types
- used for shareable types
- cant write something that has emission of js
- using `declare` tells that somewhere in runtime you'll find a variable or function or class for which see the types here
- its useful where we use the function anywhere and type is seen from `declare`
- useful when a function is assigned from a library with its type defined already and is used somewhere in runtime, all functions will then be written with declare in a `.d.ts` file to make it available everywhere
- while writing a normal .ts code too, u can declare and use the same signatured function everywhere if you dont want to define the function then and there itself
- declare makes sense in a .d.ts file mostly
- for component specific types, use .ts and for shareable ones use .d.ts with declares

```ts
declare function greet(name: string): void;
```

```ts
// in a .d.ts file as well define all shareable types in a .d.ts file in declares so that they can be used everywhere
//  you dont need to use declare for interfaces or types or enums as they themselves have 0 js emitted
```

## Ts config file

- generation: `tsc --init`
- without this file, ts treats all .ts files as part of a single script and causes redeclaration issues if declared vars with same name in different .ts files
- this can be changed when used export in each file to treat them as different modules
- this can also be fixed by using `"moduleDetection": "force"`, it ensures each file regardless of use of import/export is treated as a separate module
- we use `"isolateModules": true` hand in hand with this for transpiling each file independently without relying on other imports
- on top of this another method of fixing this is by using `"module": "nodenext"` (or any node version, not commonJS). This has a higher priority over the newer `moduleDetection` config. If this module is present, `moduleDetection` has no significance or does not override the behaviour even if we do `"moduleDetection": "auto"`

## Data types in TS

- **Primitive(types that are present as default)**: Number, Boolean, String, Null, Undefined, BigInt, Symbol
- **Object**: Array, Tuple, Object
- **Special**: any, unknown, never, void
- **Advanced**: union, intersection, type alias, enum, literal types
- **Function (some include this as a type as well treat as additional)**: `const add(x: numner, y:number) => number`
- `var/let/const var_name:type_name = literal` is the general syntax for all types

```ts
//var with type declaration:
const age: number = 20;

// object declaration sample
const obj1: { name: string; age: number } = { name: "dinkar", age: 21 };

//array(same types)
const arr1: number[] = [1, 2, 3, 4];
const arr2: Array<Number> = [5, 6, 7, 80];

//tuple declaration (variable types but order matter)
const tup1: [string, number] = ["dinkar", 20];

// function type:
const add: (x: number, y: number) => number = (x, y) => x + y;
```

## Primitive data types

(Number, string, boolean, null, undefined, symbol. bigint)

### Number data type

- `let age: number = 20`
- if:

```ts
let num1: number = 20; //this can also be automatically inferred without explicitly saying :number
let num2: number = 20;
let sum = num1 + num2;
//sum is automatically number, called type inference
```

- conversion from num to string and vice versa

```ts
let str: string = num1 + "";
//or
let str: string = toString(num1);

//for string to number:
let num: number = +str or Number(str);
```

### String data type

- `let username:string = 'Dinkar'`, can be inferred to string as well

### Boolean data type

- `let isTrue:boolean = false`
- truthy and falsy values pls see

### Null and undefined

- null is an object, tells explicityl that the var will take no values whatsoever that is permanent or complete absence, while undefined shows current absence of values it will take a value later
- `let username:null = null`, generally used when there is null if user is absent or not logged in and later when logged in take value, `let username:null | string = null`
- `null === undefined` never true in double equal true as null is type coerced as undefined :D
- null + 0 = 0 (null coerced to number)
- undefined + 0 = NaN (undefined coerced to NaN)
- but null == 0 never lol, null is only loosely equal to undefined and vice versa
- same way undefined == NaN is false, even NaN == NaN is false lolll

### BigInt

- in js there is a safe limit for number data type, find this limit, it is probably
  ${2^{53} - 1}$, beyond which precision issues arise
- add `n` at last = bigint

```ts
const num = 100n;
//or
const num: bigint = 100;
```

## Symbol

- generation of unique values everytime, two symbols are nevel equal

```ts
const sym = Symbol();
const sym2 = Symbol();
console.log(sym == sym2); //gives false

//generation of unique objects with unique ids and names, here symbols are used as values:

interface Emp {
  id: symbol;
  name: symbol;
}

interface Emp1 {
  [x: symbol]: string | number;
}

const arr: Emp[] = [];
const arr1: Emp1[] = [];

//generates unique id and name, but id and name fields are accessible, and visible in 'for...in' loop
for (let i = 2; i < 7; i++) {
  const id = Symbol("id");
  const name = Symbol("name");
  const emp = {
    id,
    name,
  } satisfies Emp;
  arr.push(emp);
}

//when symbol is used as keys, its not visible in for..in, hence are made private but can be accessed using Object.getOwnSymbolProperties(obj_name)

for (let i = 2; i < 7; i++) {
  const id = Symbol("id");
  const name = Symbol("name");
  const emp = {
    [id]: 101,
    [name]: "name",
  } satisfies Emp1;
  arr1.push(emp);
}
```

## Object Data Types

### Array

- same type of data stored, contiguous storage, collection of similar data type
- written as: `const ages: number[] = [23, 24, 25]`
- pre-defined data type only not user defined

```ts
//let it auto infer types
const ages = [23, 24, 25]; //takes auto as number
//or
const ages: number[] = [23, 24, 25];
//or
const ages: Array<number> = [23, 24, 25];

//it wont allow:
ages.push("dinkar"); //as array is of numbers type

//making array readonly:
const ages: ReadonlyArray<number> = [23, 24, 25]; //no we cant mutate this array
```

### Tuple

- no tuple in js
- in ts tuple is constructed for storing multiple data types, compiled as normal array only
- types defined in order of entered data so order is enforced
- defined as: `let user: [number, string, number] = [23, 'dinkar', 24]`
- also yes fixed length

```ts
const emp1: [string, number, boolean] = ["dinkar", 22, true];
//you can however do without type addition in definition:
emp1.push(172);

//for readonly:
const emp1: readonly [string, number, boolean] = ["dinkar", 22, true];
```

### Object

```ts
const obj: {
  name: string;
  age: number;
} = {
  name: "Dinkar",
  age: 20,
};

//known optional fields
const obj1: {
  name: string;
  age: number;
  percentage?: number;
  address?: string;
} = {
  name: "Dinkar",
  age: 20,
  percentage: 99,
};

// addition of unknown properties later on
const obj2: {
  name: string;
  age: number;
} = {
  name: "Dinkar",
  age: 20,
};

// obj2.company = 'JTG'; throws error
//in that case you can:
const obj3: {
  [key: string]: string | number;
} = {
  name: "Dinkar",
};

obj3.company = "JTG"; // now we can add, above should contain all possible types of values

//types for nested objects
const obj4: {
  name: string;
  age: number;
  address: {
    [key: string]: string;
  }; //or can also do address{sector:string, city:string}
} = {
  name: "Dinkar",
  age: 20,
  address: {
    sector: "20",
    city: "gurgaon",
  },
};
```

## Special Data Types

### Any

- allows a variable to store anything, any type, not generally recommended as completely disables type checking
- used when
  - need to migrate js to ts
  - dealing with dynamic values from APIs
  - when working with third party libraries that lack type definitions

### Unknown

- similar to `any` but a bit type safer as forces type checking before performing operations on value

```ts
//no need to check, any disables type checking once and for all for this var
let value1: any = 30;
value1 = "dinkar";
value1 = value1.toUpperCase();
console.log(value1);

// need to check type that its string before applying its methods
let value: unknown = 30;
value = "dinkar";
if (typeof value === "string") value = value.toUpperCase();
console.log(value);
```

## Function types

### Return types

```ts
function returnNumber(): number {
  return 10;
}

function inferredReturnNumber() {
  return 20;
}

function returnVoid() {}

//conditional return
function conditionalReturn(): string | number {
  const check = true;
  let num = 23;
  let str = "dinkar";
  return check ? num : str;
}

//for more return types, use a series of all possible unions of types, refrain from using `any`

//for arrow functions:
const returnHello: () => string = () => "Hello";
```

#### Never

- when the function is not in the state to return anything itself, when controller cannot reach the endpoint of the function.
- `never` and `void` are different as in former, not able to return, in latter not having anythnig to return

```ts
//not in the state to return anything, if not having anything to return have void
function loopFunction(): never {
  while (true) {
    console.log("dinkar");
  }
}

function unreturnable(): never {
  throw new Error("Not found");
}
```

### Params types

```ts
function add(a: number, b: number): number {
  return a + b;
}
console.log(add(23, 45)); //68

function multipleTypesParams(a: string | number | boolean): string {
  return a + "";
}
console.log(multipleTypesParams(true)); //true (string)

function mightBeUndefinedParams(a: number, text?: string): string {
  if (text) return text + a;
  return "Age: " + a;
}
console.log(mightBeUndefinedParams(23)); //Age: 23

function defaultParams(a: number, text: string = "Age: "): string {
  return text + a;
}
console.log(defaultParams(23)); //Age: 23

// arrow functions syntax:
const arrowWithParamTypes: (a: number, b: number) => number = (a, b) => a + b;
```

## Advanced types

### Union ( | )

- when a var can have multiple types, do their union, saw that multiple times above
- `declare const value: string | number`

### Intersection ( & )

- combine multiple types into one

```ts
//Difference between union and intersection
const union: { name: string } | { roll: number } = {
  name: "dinkar",
}; // you can use either of name or roll or both (like union behaviour in sets)

//but if you use intersection, you need to use both types
const intersection: { name: string } | { roll: number } = {
  name: "dinkar",
  roll: 23,
}; //not only name or only roll
```

### Enum

- a data type that allows only a set of values that a variable can take

```ts
enum Days {
  mon = "Monday",
  tue = "Tuesday",
  wed = "Wednesday",
  thurs = "Thursday",
  fri = "Friday",
  sat = "Saturday",
  sun = "Sunday",
}

const day: Days = Days.mon; //can only take values from mon to sun

// if mon to sun were not given any values like "Monday", etc then they take default values from 0 to onwards
enum Defaults {
  a,
  b,
  c,
  d,
  e,
}

const default1: Defaults = Defaults.a;
const default2: Defaults = Defaults.b;
console.log(default1); //gives 0
console.log(default2); //gives 1
```

### Literal Types

- restricts the values a variable can take, concept is somewhat similar to an enum but enum is considered more structured and readable

```ts
let direction: "left" | "right";
direction = "left"; // ✅
direction = "up"; // ❌ Error

let diceRoll: 1 | 2 | 3 | 4 | 5 | 6;
diceRoll = 3; // ✅
diceRoll = 7; // ❌
```

### Type Aliasing

//see in `Type` section

## Interface

- a way to define the structure of object, function, etc
- can reuse
- can extend

### Interface in Objects

```ts
interface Student {
  name: string;
  age: number;
  college: string;
  gender?: string; //optional
}

// extending an interface, valid for all use cases of an interface, not just in objects
interface Teacher extends Student {
  subject: string;
}

const student1: Student = {
  name: "dinkar",
  age: 23,
  college: "MMMUT",
};

const student2 = {
  name: "prakhar",
  age: 23,
  college: "MMMUT",
};

const teacher1: Teacher = {
  name: "shailendra",
  age: 45,
  college: "PSIT",
  subject: "Maths",
};
```

### Interface in Functions

```ts
interface Add {
  (a: number, b: number): number;
}

const addNumbers: Add = (a, b) => a + b;

const addEvenNumbers: Add = (a, b) => {
  if (a & 0 && b & 0) return a + b;
  return -1;
};
```

### Interface in Classes

```ts
interface Vehicle {
  type: string;
  wheels: number;
  registrationNumber: number;
  moves(): void;
}

class Bus implements Vehicle {
  type = "HMV";
  wheels = 6;
  registrationNumber = 10000;
  moves() {
    console.log("Bhrrrr");
  }
}
```

### Intersection of interfaces

```ts
interface PersonType1 {
  name: string;
}

interface PersonType2 {
  age: number;
}

type PersonTypeCombined = PersonType1 & PersonType2;

//you cannot do intersection of 2 interfaces, use a type for that

const personObj: PersonTypeCombined = {
  name: "Dinkar",
  age: 23,
};
```

## Type

- custom types for obj, functions, etc too

```ts
type DataType = {
  name: string;
  email: string;
};
```

### Type Aliasing using `type` keyword

- renaming types for better readability (everytime we use type, we are doing type aliasing only, above as well)
- using concept of literal types for more flexible set of allowed values in a variable is also often followed

```ts
//single type
type ID = number;
const id: ID = 101;

//use of literal types
type Direction = "left" | "right" | "up" | "down";
const direction: Direction = "left";
//intellisense shows the set of allowed values automatically
```

### Differences between type and interfaces

- you can use `union, intersection` with `types` but not `interfaces`, and you can use `extends` with `interfaces` but not with `types`

## DOM Handling and TypeCasting

- answers why we need to sometimes typecast DOM elements as `HTMLElement`

```ts
const headingEl = document.querySelector("h1")!; //type is HTMLHeadingElement, never null as we explicitly tell using `!` that this wont ever be null

const headingElUsingClass = document.querySelector(".heading")!; // when selected using class, the type is Element, not HTMLElement, so we can't use HTML methods like `style`. This happens as elements that are not HTMLElements(like SVGElement and MathMLElement) can also be selected using a class, hence now we need to typecast it using `as HTMLHeadingElement`

const headingElUsingClassCastedAsHTMLElement = document.querySelector(
  ".heading"
)! as HTMLHeadingElement;

console.log(headingEl.textContent);
// console.log(headingElUsingClass.style); gives error as not an HTMLElement

console.log(headingElUsingClassCastedAsHTMLElement.style); //works
```

## Class

- a blueprint of an object, just a structure of the object, has no space of itself
- can have members, methods used by an object of that class (abstraction and encapsulation, can also inherit and have polymorphism)
- we can define the type of members then and there, same goes with methods, the only condition being all defined members should be used

```ts
class Product {
  name: string;
  price: number;
  pId: number;
  inCart: boolean = false;
  isOrdered: boolean = false;

  constructor(name: string, price: number, pid: number) {
    this.name = name;
    this.price = price;
    this.pId = pid;
  }

  addToCart(): void {
    this.inCart = true;
  }

  buyProduct(): string {
    if (this.inCart) {
      return `product ${this.name} is ordered in ${this.price}`;
    }
    return `please add product to cart`;
  }
}

const product1 = new Product("Phone", 100000, 101);
const product2 = new Product("Milk", 60, 102);
console.log(product1.buyProduct()); //no product in cart
product2.addToCart();
console.log(product2.buyProduct()); //product Milk is ordered in 60
```

- you can also define an interface if the class's type is used in multiple classes

```ts
interface ProductType {
  name: string;
  price: number;
  pId: number;
  inCart: boolean;
  isOrdered: boolean;
  addToCart(): void;
  buyProduct(): void;
}

class Products implements ProductType {
  ....
}
```

- **Inheritance**:

```ts
class DiscountedProduct extends Product {
  discount: number;

  constructor(name: string, price: number, pid: number, discount: number) {
    super(name, price, pid); // ✅ Calls Product's constructor
    this.discount = discount;
  }

  getFinalPrice(): number {
    return this.price - (this.price * this.discount) / 100;
  }

  // Overriding parent method
  buyProduct(): string {
    const baseMessage = super.buyProduct(); // ✅ Call parent method
    return `${baseMessage}. After ${
      this.discount
    }% discount, final price: ${this.getFinalPrice()}`;
  }
}

const prod = new DiscountedProduct("Laptop", 50000, 1, 10);
prod.addToCart();
console.log(prod.buyProduct());

//again the ProductType interface can be extended for DiscountType if needed elsewhere
```

### Access Modifiers

- controls utilisation access of members/methods of a class
- **Private**: private to that class, cant be accessed directly from the object or in a class inherting the base class containing that private member
- **Protected**: cant be accessed outside the class but inherited by a class inheriting the base class
- **Public**: default and can be accessed everywhere
- add these access modifiers before the var name in type definition

```ts
class Product {
  private pId: number; //not accessible anywhere outside the class
  protected type: string;
  protected inCart: boolean = false;
  name: string;
  protected price: number;
  constructor(name: string, type: string, price: number, pId: number) {
    this.name = name;
    this.type = type;
    this.price = price;
    this.pId = pId;
  }

  addToCart(): void {
    this.inCart = true;
  }

  getProductId(): number {
    return this.pId;
  }

  isAddedToCart(): boolean {
    return this.inCart;
  }

  getPrice(): number {
    //getter
    return this.price;
  }

  setPrice(price: number): void {
    //setter
    this.price = price;
  }
}

class Order extends Product {
  private oId: symbol = Symbol();
  protected isOrdered: boolean = false;

  constructor(name: string, type: string, price: number, pId: number) {
    super(name, type, price, pId);
  }

  getOrderType(): string {
    return this.type; //type is accessible in inherited class
  }
  // getPId(): number {
  //     return this.pId;
  // } //pId is not accessible as private member

  getOrderId(): symbol {
    return this.oId;
  }

  orderProduct(): string {
    if (this.inCart) {
      //able to access the .inCart member in inherited class
      this.isOrdered = true;
      return `Ordered product: ${
        this.name
      } with product id: ${this.getProductId()}`;
    } else {
      this.addToCart();
      return `Product added to cart, please re-order`;
    }
  }
}

const product1 = new Product("shoes", "wearable", 1000, 101);
//cant do product1.pId or product1.type or product.inCart
const order1 = new Order("shoes", "wearable", 1000, 101);
console.log(order1.orderProduct());
console.log(order1.orderProduct());
```

### Getters and Setters

- we used them above, getters access private/protected members, setters mutate them

### Static keyword

- members/methods meant only for a class, not separately provided to its instances but shared by all of them
- used for shared memmbers/methods, properties that are same for each object(global constants) or utility methods, these help with more memory efficiency
- cannot have non static methods/members used inside static ones as those would be instance specific and we want the static ones to be not dependent on instances at all

```ts
class Fruits {
  taste: string;
  constructor(taste: string) {
    this.taste = taste;
  }
}

interface Foods extends Fruits {
  nature: string;
}

class Apple extends Fruits {
  size: number;
  color: string;
  static name: string = "Apple"; //never changes, not instance specific, shared by all instances
  constructor(taste: string, size: number, color: string) {
    super(taste);
    this.size = size;
    this.color = color;
  }
  timeToFinishEating(): number {
    return this.size / 10;
  }
  static peel(): void {
    console.log("Peeled off"); //never changes
  }
}
const apple1 = new Apple("sweet", 4, "red");
console.log(Apple.name); //accessing static members
```

## Type Guards

- technique used to narrow down the type of a variable using a conditional block
- checking type of a variable before applying related methods
- types of typeguard:
  - **typeof**: normal variable check
  - **instanceof**: checks instance's class (as typeof wont work)
  - **Custom type**: for interfaces, etc
- why?
  - provides better type safety
  - apply conditions with data type
  - helps ts infer types automatically

```ts
//using typeof
let vari: string | number;
vari = "dinkar";
if (typeof vari === "string") {
  //this is a type guard. we are narrowing down it to just string
  vari = vari.toUpperCase();
  console.log(vari);
}

//using instanceof
class Product {}

class Order {}

const product = new Product();
const order = new Order();

function checkClassType(data: Order | Product): string {
  if (data instanceof Product) return "data is a product";
  else return "data is an order";
}

console.log(checkClassType(order)); //data is an order

//guarding Custom Types
interface UserData {
  name: string;
  city: string;
}

interface UserInfo {
  id: number;
  email: string;
}

const userData: UserData = {
  name: "Dinkar",
  city: "Kanpur",
};

checkUserInfo(userData);

function checkUserInfo(data: UserData | UserInfo) {
  if ((data as UserData).name != undefined) {
    console.log("its user data with user name", data.name);
  } else {
    console.log("its user info with email id", data.email);
  }
}
```

## Generics

- allow us to create reusable components that work with a variety of data types while maintaining type safety
- means we can reuse components and make it flexible for any type while also maintaining type safety

```ts
function inputFunction<T>(data: T): T {
  return data;
}

// will work like:
let inputStr = inputFunction("Dinkar"); //string
let inputNum = inputFunction(23); //number
let inputBool = inputFunction(true); //boolean
let inputArr = inputFunction(["adinka", "aaa"]);

//for returning single value from array however:
function inputArray<T>(data: T[]): T | undefined {
  return data[0];
}

//generics in interfaces (similar for types and other)
interface GenericInterface<T, S> {
  object: T;
  add(arg1: S, arg2: T): S;
}

const objects: GenericInterface<number, string> = {
  object: 23,
  add(arg1: string, arg2: number): string {
    return arg1 + arg2;
  },
};
```

## keyOf

- to get the keys of a type as a union of string of those key names
- primarily used for type safety when working with objects

```ts
interface Laptop {
  name: string;
  model: number;
  price: number;
  processor: string;
}

const laptop1: Laptop = {
  name: "HP Pavilion",
  model: 1002,
  price: 60000,
  processor: "Ryzen 5",
};

//getting key types from interface
const fromInterface: keyof Laptop = "model"; //name/model/price/processor as strings

//gettting key types from an object
const fromObject: keyof typeof laptop1 = "name"; //allowed values same as above
```

- **IMP INFO**: if its there as `[key: string]: string`, then this key can take `stirng|number` type as internally JS converts number index to string index (or symbol if explicityl specified as we have seen above) for some reason
  - so if `const arr = [1,2,3,4]` is there, `arr[0]` will be converted to `arr["0"]` and so `arr["0"]` and `arr[0]` gives the same result
  - this nature is there as string can represent any object property as well, so indexing becomes easier, but constraint is that key can only be a string or a number

## Index Signatures

- allows to define objects with dynanmic keys while specifying the type of their values
- basically the `[key: string]:string` part we wrote above
- we know key can majorly be only string or a symbol
- values however can be anything

```ts
interface ObjectType1 {
  [key: string]: string | number;
}

const obj1: ObjectType1 = {
  name: "dinkar",
  age: 34,
  //can add anything here and as you use other type of values, keep defining above
};

//Flexible object shapes - if you want to make certain keys fixed and others flexible:
interface ObjectType2 {
  name: string;
  age: number;
  [key: string]: string | number;
}

const obj2: ObjectType2 = {
  name: "Dinakr",
  age: 23,
  birthMark: "mole on right arm", //optional
};

//now doing this we can also add properties like:
obj2.caste = "general";

// if we want to restrict doing above, we can use the readonly keyword with the index signature like:
interface ObjectType3 {
  name: string;
  age: number;
  readonly [key: string]: string | number;
}

const obj3: ObjectType3 = {
  name: "Dinakr",
  age: 23,
  birthMark: "mole on right arm", //optional
};

//but now cant do:
// obj3.caste = "general";
```

## Utility Types

- these are built in types that help to transform and manipulate other types in a convenient manner
- Below are majorly types that work on **objects**(union of objects/intersection of objects that are also objects):
  - **Partial**: Not wanting all properties to be required mentioned in the type def
  - **Required**: Also wanting optional properties to be required
  - **Readonly**: Can't modify values if readonly
  - **Pick**: Specifically pick required values
  - **Omit**: Specifically remove the properties that you dont wanna include

```ts
interface ObjectType {
  name: string;
  mobile: number;
  email: string;
  address: string;
  gender?: "male" | "female";
  isHonest?: boolean;
}

const obj1: ObjectType = {
  //all except optional ones are required to be entered
  name: "Dinkar",
  mobile: 988,
  email: "aa",
  address: "aaa",
  gender: "male",
};

const obj2: Partial<ObjectType> = {
  //all properties become optional
  name: "Dinkar",
};

function sampleObject(data: Partial<ObjectType>) {
  return data;
}

sampleObject({ name: "Dinkar" }); //not required to specify all

const obj3: Required<ObjectType> = {
  //even optional ones are needed here
  name: "Dinkar",
  mobile: 988,
  email: "aa",
  address: "aaa",
  gender: "male",
  isHonest: true,
};

//generally we can do
obj3.email = "bb";
//if we dont want that:

const obj4: Readonly<ObjectType> = {
  //even optional ones are needed here
  name: "Dinkar",
  mobile: 988,
  email: "aa",
  address: "aaa",
  gender: "male",
  isHonest: true,
};
// obj4.email = 'cc'; cant do this now

const obj5: Pick<ObjectType, "name" | "email" | "isHonest"> = {
  name: "Dinkar",
  email: "aa",
  //cant include any other property
}; // can now pick only those properties that you want, the ones that were defined optional in interface and picked here remain optional

const obj6: Omit<ObjectType, "name"> = {
  mobile: 99,
  email: "aa",
  address: "bb",
  // name: 'dinkar', //can't as name is omitted
  //also omitting an already optional property wont make any difference
};
```

- Below are the ones used in union of types, not objects:
  - **Exclude**: exclude the types from union that you dont want
  - **Extract**: extract the ones you want
  - **NonNullable**: variable cant take nullable values if present in its type
  - **Record**: conversion of a union of strings to the keys of object that take the type of values defined in second argument of `Record<arg1, arg2>`

```ts
type APIStatus = "pending" | "resolved" | "error" | "loading";

let api1: Exclude<APIStatus, "pending" | "resolved"> = "error"; //can now take only error or loading

let api2: Extract<APIStatus, "pending" | "resolved"> = "pending"; // can now take only pending or resolved

type RandomTypes = string | number | boolean | string[] | null | undefined;
let value: NonNullable<RandomTypes> = "Aloo"; //can take any value of above types except null and undefined as those are nullables

type SiteRoles = "admin" | "guest" | "id"; //helps converting from union of strings to object keys (opposite of keyof)
const siteRole1: Record<SiteRoles, string | number> = {
  admin: "Dinkar",
  guest: "Prakhar",
  id: 23,
};
```

## Namespaces

- a namespace is a collection of classes, functions, variables, etc confined to that area and helps separating similar named classes/functions from colliding from each other based on the use case

```ts
namespace User {
  export class Auth {
    login(): void {
      console.log("Email pwd verified, user logged in");
    }
  }

  export function isAuthorized(): boolean {
    const user: boolean = true;
    return user;
  }
}

namespace Admin {
  export class Auth {
    login(): void {
      console.log("Admin logged in, here's some site info");
    }
  }

  export function isAuthorized(): boolean {
    const admin: boolean = true;
    return admin;
  }
}

const user1 = new User.Auth();
user1.login();

const admin1 = new Admin.Auth();
admin1.login();
```

- namespaces are no longer used in the module era of TS, the behaviour is achieved by defining same set of classes/functions/etc in separate files and using the `as` keyword for renaming same named exports as use case

```ts
// UserAuth.ts
export class Auth {
  login() {
    console.log("User login");
  }
}

// AdminAuth.ts
export class Auth {
  login() {
    console.log("Admin login");
  }
}
```

```ts
import { Auth as UserAuth } from "./UserAuth";
import { Auth as AdminAuth } from "./AdminAuth";

const userAuth = new UserAuth();
const adminAuth = new AdminAuth();
```

## Decorators

- these are special kind of declaration that can be attached to classes, mehotds, properties, parameters to modify their behaviour
- decorators can be used in method overriding

```ts
//for logging class name
function classNameLogger(constructor: Function) {
  console.log(constructor.name);
}

//for logging details about any key
function getKeyDetails(target: any, key: any) {
  console.log(key);
}

//for overriding methods

//when trying to access the methods, use this
function overrideAdd(target: any, key: string, descriptor: PropertyDescriptor) {
  //descriptor.value has the function that gets executed
  descriptor.value = function (...args: any[]) {
    // Explicitly tell TypeScript the type of `this`
    const that = this as CustomMaths;
    return `The sum is ${that.value1 + that.value2}`;
  };

  return descriptor;
}

//when just concerned with result
function overrideAdd2(
  target: any,
  key: string,
  descriptor: PropertyDescriptor
) {
  //orignalMethod gets the orignal function from descriptor.value
  const originalMethod = descriptor.value;

  //descriptor.value gets modified:
  descriptor.value = function (...args: any[]) {
    console.log("inside decorated add, this: ", this);
    const result = originalMethod.apply(this, args);
    return `The sum is ${result}`;
  };

  return descriptor;
}

@classNameLogger //this is how we use a decorator, just above to that portion
class CustomMaths {
  value1: number;

  @getKeyDetails
  value2: number;

  constructor(x: number, y: number) {
    this.value1 = x;
    this.value2 = y;
  }

  @overrideAdd2
  add(): number {
    return this.value1 + this.value2;
  }
}

const op1 = new CustomMaths(23, 34);
console.log(op1.add());
```

## Typed Promises

```ts
interface ObjectType {
  name: string;
  age: number;
}

function function1(): Promise<string> {
  return new Promise((res) => {
    setTimeout(() => {
      res("Function 1 completed");
    }, 2000);
  });
} //type Promise<string> if funciton returns a promise which returns a string when resolved

//without promise the funciton2 must have been executed before function1 as 1 is asynchronous

function function2() {
  return "Must be called after function 1";
}

function function3(): Promise<ObjectType> {
  return new Promise((res) => {
    setTimeout(() => {
      res({ name: "Dinkar", age: 23 });
    }, 2000);
  });
} // when you need to return an object as a promise resolution, helpful in api calling syntax

function1().then((res) => {
  console.log(res);
  console.log(function2());
});
```

## API calling in TS

```ts
interface APIResType {
  userId: string;
  id: number;
  title: string;
  completed: boolean;
}

async function apiCallHandling(): Promise<APIResType> {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos/3");
  const data = res.json();
  return data;
}

apiCallHandling()
  .then((obj: APIResType) => {
    console.log(obj);
  })
  .catch((err) => console.error(err));
```

## `satisfies` keyword

- used when we want the type definition of object too and literal type too for utilisation of literal methods without using a typeguard or conditional checking (auto narrow down)

```ts
interface ObjectType {
  name: string;
  age: string | number;
}

const obj1: ObjectType = {
  name: "Dinkar",
  age: "twenty three",
};

//obj1.age.toUpperCase(); //is not valid as it doesnt know its literal type without a typeguard that would narrow down its type
if (typeof obj1.age === "string") obj1.age.toUpperCase(); //this would do

//now if we want that literal types shud also be narrowed automatically based on data enetered, we would use satisfies
const obj2 = {
  name: "Dinkar",
  age: "twenty three",
} satisfies ObjectType;

// now we can do
obj2.age.toUpperCase();

//we can also use `as` but that would break the object structure, it will be like the object shud contain minimum of name and age of given types but can also add additional values
const obj3 = {
  name: "Dinkar",
  age: "twenty three",
  gender: "male",
} as ObjectType;
// also still obj3.age.toUpperCase() wont be allowed
```

## Best Practices

- do not use `Number, String` etc use `number, string`, those are wrapper classes above the primitive data type, resolution of such types take more time, would work but time taking conversion
- will add more later
