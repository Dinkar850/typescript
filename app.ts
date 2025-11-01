// // const id = Symbol("id");

// // interface Emp {
// //   id: symbol;
// //   name: symbol;
// // }

// // interface Emp1 {
// //   [x: symbol]: string | number;
// // }

// // const arr: Emp[] = [];
// // const arr1: Emp1[] = [];

// // //generates unique id and name, but id and name fields are accessible, and visible in 'for...in' loop
// // for (let i = 2; i < 7; i++) {
// //   const id = Symbol("id");
// //   const name = Symbol("name");
// //   const emp = {
// //     id,
// //     name,
// //   } satisfies Emp;
// //   arr.push(emp);
// // }

// // for (let i = 2; i < 7; i++) {
// //   const id = Symbol("id");
// //   const name = Symbol("name");
// //   const emp = {
// //     [id]: 101,
// //     [name]: "name",
// //   } satisfies Emp1;
// //   arr1.push(emp);
// // }

// // console.log(arr[0]?.id == arr[3]?.id);
// // // const ages: ReadonlyArray<string | number> = [23, 23, 23, "anil"];
// // const ages: ReadonlyArray<number> = [23, 24];

// // const obj: {
// //   name: string;
// //   age: number;
// // } = {
// //   name: "Dinkar",
// //   age: 20,
// // };

// // //known optional fields
// // const obj1: {
// //   name: string;
// //   age: number;
// //   percentage?: number;
// //   address?: string;
// // } = {
// //   name: "Dinkar",
// //   age: 20,
// //   percentage: 99,
// // };

// // // addition of unknown properties later on
// // const obj2: {
// //   name: string;
// //   age: number;
// // } = {
// //   name: "Dinkar",
// //   age: 20,
// // };

// // // obj2.company = 'JTG'; throws error
// // //in that case you can:
// // const obj3: {
// //   [key: string]: string | number;
// // } = {
// //   name: "Dinkar",
// // };

// // obj3.company = "JTG"; // now we can add, above should contain all possible types of values

// // //types for nested objects
// // const obj4: {
// //   name: string;
// //   age: number;
// //   address: {
// //     [key: string]: string;
// //   }; //or can also do address{sector:string, city:string}
// // } = {
// //   name: "Dinkar",
// //   age: 20,
// //   address: {
// //     sector: "20",
// //     city: "gurgaon",
// //   },
// // };

// // let value: unknown = 30;
// // value = "dinkar";
// // if (typeof value === "string") value = value.toUpperCase();
// // console.log(value);

// // let value1: any = 30;
// // value1 = "dinkar";
// // value1 = value1.toUpperCase();
// // console.log(value1);

// // function returnNumber(): number {
// //   return 10;
// // }

// // function inferredReturnNumber() {
// //   return 20;
// // }

// // function returnVoid() {}

// // //conditional return
// // function conditionalReturn(): string | number {
// //   const check = true;
// //   let num = 23;
// //   let str = "dinkar";
// //   return check ? num : str;
// // }

// // //more return types, use a series of all possible unions of types, refrain from using `any`

// // //not in the state to return anything, if not having anything to return have void
// // function loopFunction(): never {
// //   while (true) {
// //     console.log("dinkar");
// //   }
// // }

// // function unreturnabl(): never {
// //   throw new Error("Not found");
// // }

// // const returnHello: () => string = () => "Hello";

// // function add(a: number, b: number): number {
// //   return a + b;
// // }
// // console.log(add(23, 45)); //68

// // function multipleTypesParams(a: string | number | boolean): string {
// //   return a + "";
// // }

// // console.log(multipleTypesParams(true)); //true (string)

// // function mightBeUndefinedParams(a: number, text?: string): string {
// //   if (text) return text + a;
// //   return "Age: " + a;
// // }

// // console.log(mightBeUndefinedParams(23)); //Age: 23

// // function defaultParams(a: number, text: string = "Age: "): string {
// //   return text + a;
// // }

// // console.log(defaultParams(23)); //Age: 23

// // // arrow functions syntax:
// // const arrowWithParamTypes: (a: number, b: number) => number = (a, b) => a + b;
// // let num = 10;

// // const union: { name: string } | { roll: number } = {
// //   name: "dinkar",
// // }; // you can use either of name or roll or both (like union behaviour in sets)

// // //but if you use intersection, you need to use both types
// // const intersection: { name: string } | { roll: number } = {
// //   name: "dinkar",
// //   roll: 23,
// // }; //not only name or only roll

// // interface Student {
// //   name: string;
// //   age: number;
// //   college: string;
// //   gender?: string;
// // }

// // interface Teacher extends Student {
// //   subject: string;
// // }

// // const student1: Student = {
// //   name: "dinkar",
// //   age: 23,
// //   college: "MMMUT",
// // };

// // const student2 = {
// //   name: "prakhar",
// //   age: 23,
// //   college: "MMMUT",
// // };

// // const teacher1: Teacher = {
// //   name: "shailendra",
// //   age: 45,
// //   college: "PSIT",
// //   subject: "Maths",
// // };

// // // you can make a property optional as well

// // interface Add {
// //   (a: number, b: number): number;
// // }

// // const addNumbers: Add = (a, b) => a + b;
// // const addEvenNumbers: Add = (a, b) => {
// //   if (a & 0 && b & 0) return a + b;
// //   return -1;
// // };

// // interface Vehicle {
// //   type: string;
// //   wheels: number;
// //   registrationNumber: number;
// //   moves(): void;
// // }

// // class Bus implements Vehicle {
// //   type = "HMV";
// //   wheels = 6;
// //   registrationNumber = 10000;
// //   moves() {
// //     console.log("Bhrrrr");
// //   }
// // }

// // interface PersonType1 {
// //   name: string;
// // }

// // interface PersonType2 {
// //   age: number;
// // }

// // type PersonTypeCombined = PersonType1 & PersonType2;

// // const personObj: PersonTypeCombined = {
// //   name: "Dinkar",
// //   age: 23,
// // };

// // type Fruit = {
// //   type: string;
// //   noOfNutrients: number;
// // };

// // class Orange implements Fruit {
// //   type = "Citrus";
// //   noOfNutrients = 4;
// // }

// // // enum Days {
// // //   mon = "Monday",
// // //   tue = "Tuesday",
// // //   wed = "Wednesday",
// // //   thurs = "Thursday",
// // //   fri = "Friday",
// // //   sat = "Saturday",
// // //   sun = "Sunday",
// // // }

// // // const day: Days = Days.mon; //can only take values from mon to sun

// // // // if mon to sun were not given any values like "Monday", etc then they take default values from 0 to onwards
// // // enum Defaults {
// // //   a,
// // //   b,
// // //   c,
// // //   d,
// // //   e,
// // // }

// // // const default1:Defaults = Defaults.a;
// // // const default2:Defaults = Defaults.b;
// // // console.log(default1); //gives 0
// // // console.log(default2); //gives 1

// // //

// // type Direction = "left" | "right" | "up" | "down";
// // const direction: Direction = "left";

// // type ID = number;
// // const id: ID = 101;

// // interface Product {
// //   name: string;
// //   price: number;
// //   pId: number;
// //   inCart: boolean;
// //   isOrdered: boolean;
// //   addToCart(): void;
// //   buyProduct(): void;
// // }

// interface Discount extends Product {
//   discount: number;
//   getFinalPrice(): number;
// }

// // class Product {
// //   private name: string;
// //   price: number;
// //   pId: number;
// //   inCart: boolean = false;
// //   isOrdered: boolean = false;

// //   constructor(name: string, price: number, pid: number) {
// //     this.name = name;
// //     this.price = price;
// //     this.pId = pid;
// //   }

// //   addToCart(): void {
// //     this.inCart = true;
// //   }

// //   buyProduct(): string {
// //     if (this.inCart) {
// //       return `product ${this.name} is ordered in ${this.price}`;
// //     }
// //     return `please add product to cart`;
// //   }
// // }

// // const product1 = new Product("Phone", 100000, 101);
// // const product2 = new Product("Milk", 60, 102);
// // console.log(product1.buyProduct()); //no product in cart
// // product2.addToCart();
// // console.log(product2.buyProduct()); //product Milk is ordered in 60

// class Product {
//   private pId: number; //not accessible anywhere outside the class
//   protected type: string;
//   protected inCart: boolean = false;
//   name: string;
//   price: number;
//   constructor(name: string, type: string, price: number, pId: number) {
//     this.name = name;
//     this.type = type;
//     this.price = price;
//     this.pId = pId;
//   }

//   addToCart(): void {
//     this.inCart = true;
//   }

//   getProductId(): number {
//     return this.pId;
//   }

//   isAddedToCart(): boolean {
//     return this.inCart;
//   }
// }

// class Order extends Product {
//   private oId: symbol = Symbol();
//   protected isOrdered: boolean = false;

//   constructor(name: string, type: string, price: number, pId: number) {
//     super(name, type, price, pId);
//   }

//   getOrderType(): string {
//     return this.type; //type is accessible in inherited class
//   }
//   // getPId(): number {
//   //     return this.pId;
//   // } //pId is not accessible as private member

//   getOrderId(): symbol {
//     return this.oId;
//   }

//   orderProduct(): string {
//     if (this.inCart) {
//       //able to access the .inCart member in inherited class
//       this.isOrdered = true;
//       return `Ordered product: ${
//         this.name
//       } with product id: ${this.getProductId()}`;
//     } else {
//       this.addToCart();
//       return `Product added to cart, please re-order`;
//     }
//   }
// }

// const product1 = new Product("shoes", "wearable", 1000, 101);
// //cant do product1.pId or product1.type or product.inCart
// const order1 = new Order("shoes", "wearable", 1000, 101);
// console.log(order1.orderProduct());
// console.log(order1.orderProduct());

// const Obj = {
//   name: "sinkar",
//   add() {
//     return "add kar diya hai";
//   },
// };

// console.log(Obj.add());

// class Fruits {
//   taste: string;
//   constructor(taste: string) {
//     this.taste = taste;
//   }
// }

// interface Foods extends Fruits {
//   nature: string;
// }

// class Apple extends Fruits {
//   size: number;
//   color: string;
//   static name: string = "Apple"; //never changes, not instance specific, shared by all instances
//   constructor(taste: string, size: number, color: string) {
//     super(taste);
//     this.size = size;
//     this.color = color;
//   }
//   timeToFinishEating(): number {
//     return this.size / 10;
//   }
//   static peel(): void {
//     console.log("Peeled off"); //never changes
//   }
// }
// const apple1 = new Apple("sweet", 4, "red");
// console.log(Apple.name); //accessing static members

// function inputFunction<T>(data: T): T {
//   return data;
// }

// // will work like:
// let inputStr = inputFunction("Dinkar"); //string
// let inputNum = inputFunction(23); //number
// let inputBool = inputFunction(true); //boolean
// let inputArr = inputFunction(["adinka", "aaa"]);

// //for returning single value from array however:
// function inputArray<T>(data: T[]): T | undefined {
//   return data[0];
// }

// interface GenericInterface<T, S> {
//   object: T;
//   add(arg1: S, arg2: T): S;
// }

// const objects: GenericInterface<number, string> = {
//   object: 23,
//   add(arg1: string, arg2: number): string {
//     return arg1 + arg2;
//   },
// };

// //from interface or type
// interface Laptop {
//   name: string;
//   model: number;
//   price: number;
//   processor: string;
// }

// const laptop1: Laptop = {
//   name: "HP Pavilion",
//   model: 1002,
//   price: 60000,
//   processor: "Ryzen 5",
// };

// //getting key types from interface
// const fromInterface: keyof Laptop = "model"; //name/model/price/processor as strings

// //gettting key types from an object
// const fromObject: keyof typeof laptop1 = "name"; //allowed values same as above

// interface ObjectType1 {
//   [key: string]: string | number;
// }

// const obj1: ObjectType1 = {
//   name: "dinkar",
//   age: 34,
//   //can add anything here and as you use other type of values, keep defining above
// };

// //Flexible object shapes - if you want to make certain keys fixed and others flexible:
// interface ObjectType2 {
//   name: string;
//   age: number;
//   [key: string]: string | number;
// }

// const obj2: ObjectType2 = {
//   name: "Dinakr",
//   age: 23,
//   birthMark: "mole on right arm", //optional
// };

// //now doing this we can also add properties like:
// obj2.caste = "general";

// // if we want to restrict doing above, we can use the readonly keyword with the index signature like:
// interface ObjectType3 {
//   name: string;
//   age: number;
//   readonly [key: string]: string | number;
// }

// const obj3: ObjectType3 = {
//   name: "Dinakr",
//   age: 23,
//   birthMark: "mole on right arm", //optional
// };

// //but now cant do:
// // obj3.caste = "general";

// interface ObjectType {
//   name: string;
//   mobile: number;
//   email: string;
//   address: string;
//   gender?: "male" | "female";
//   isHonest?: boolean;
// }

// const obj1: ObjectType = {
//   //all except optional ones are required to be entered
//   name: "Dinkar",
//   mobile: 988,
//   email: "aa",
//   address: "aaa",
//   gender: "male",
// };

// const obj2: Partial<ObjectType> = {
//   //all properties become optional
//   name: "Dinkar",
// };

// function sampleObject(data: Partial<ObjectType>) {
//   return data;
// }

// sampleObject({ name: "Dinkar" }); //not required to specify all

// const obj3: Required<ObjectType> = {
//   //even optional ones are needed here
//   name: "Dinkar",
//   mobile: 988,
//   email: "aa",
//   address: "aaa",
//   gender: "male",
//   isHonest: true,
// };

// //generally we can do
// obj3.email = "bb";
// //if we dont want that:

// const obj4: Readonly<ObjectType> = {
//   //even optional ones are needed here
//   name: "Dinkar",
//   mobile: 988,
//   email: "aa",
//   address: "aaa",
//   gender: "male",
//   isHonest: true,
// };
// // obj4.email = 'cc'; cant do this now

// const obj5: Pick<ObjectType, "name" | "email" | "isHonest"> = {
//   name: "Dinkar",
//   email: "aa",
// }; // can now pick only those properties that you want, required ones remail required and the ones that were defined optional in interface remain optional

// const obj6: Omit<ObjectType, "name"> = {
//   mobile: 99,
//   email: "aa",
//   address: "bb",
//   // name: 'dinkar', //cant as name is omitted
//   //also omitting an already optional property wont make any difference
// };

// // const obj7: Exclude<ObjectType, "name"> = {
// //   email: 'aa',
// //   mobile: 99,
// //   address: 'bb',
// //   name: 'dinkar',
// // } //doesnt workt that way as exclude is meant to work in union types not in objects

// type APIStatus = "pending" | "resolved" | "error" | "loading";
// let api1: Exclude<APIStatus, "pending" | "resolved"> = "error"; //can now take only error or loading
// let api2: Extract<APIStatus, "pending" | "resolved"> = "pending"; // can now take only pending or resolved

// type RandomTypes = string | number | boolean | string[] | null | undefined;
// let value: NonNullable<RandomTypes> = "Aloo"; //can take any value of above types except null and undefined as those are nullables

// type SiteRoles = "admin" | "guest" | "id"; //helps converting from union of strings to object keys (opposite of keyof)

// const siteRole1: Record<SiteRoles, string | number> = {
//   admin: "Dinkar",
//   guest: "Prakhar",
//   id: 23,
// };

// function classNameLogger(constructor: Function) {
//   console.log(constructor.name);
// }

// function getKeyDetails(target: any, key: any) {
//   console.log(key);
// }

// //when trying to access the methods, use this
// function overrideAdd(target: any, key: string, descriptor: PropertyDescriptor) {
//   //descriptor.value has the function that gets executed
//   descriptor.value = function (...args: any[]) {
//     // Explicitly tell TypeScript the type of `this`
//     const that = this as CustomMaths;
//     return `The sum is ${that.value1 + that.value2}`;
//   };

//   return descriptor;
// }

// //when just concerned with result
// function overrideAdd2(
//   target: any,
//   key: string,
//   descriptor: PropertyDescriptor
// ) {
//   //orignalMethod gets the orignal function from descriptor.value
//   const originalMethod = descriptor.value;

//   //descriptor.value gets modified:
//   descriptor.value = function (...args: any[]) {
//     console.log("inside decorated add, this: ", this);
//     const result = originalMethod.apply(this, args);
//     return `The sum is ${result}`;
//   };

//   return descriptor;
// }

// @classNameLogger
// class CustomMaths {
//   value1: number;

//   @getKeyDetails
//   value2: number;

//   constructor(x: number, y: number) {
//     this.value1 = x;
//     this.value2 = y;
//   }

//   @overrideAdd2
//   add(): number {
//     return this.value1 + this.value2;
//   }
// }

// const op1 = new CustomMaths(23, 34);
// console.log(op1.add());

// interface ObjectType {
//   name: string;
//   age: number;
// }

// function function1(): Promise<string> {
//   return new Promise((res) => {
//     setTimeout(() => {
//       res("Function 1 completed");
//     }, 2000);
//   });
// } //type Promise<string> if funciton returns a promise which returns a string when resolved

// //without promise the funciton2 must have been executed before function1 as 1 is asynchronous

// function function2() {
//   return "Must be called after function 1";
// }

// function function3(): Promise<ObjectType> {
//   return new Promise((res) => {
//     setTimeout(() => {
//       res({ name: "Dinkar", age: 23 });
//     }, 2000);
//   });
// } // when you need to return an object as a promise resolution, helpful in api calling syntax

// function1().then((res) => {
//   console.log(res);
//   console.log(function2());
// });

// interface APIResType {
//   userId: string;
//   id: number;
//   title: string;
//   completed: boolean;
// }

// async function apiCallHandling(): Promise<APIResType> {
//   const res = await fetch("https://jsonplaceholder.typicode.com/todos/3");
//   const data = res.json();
//   return data;
// }

// apiCallHandling()
//   .then((obj: APIResType) => {
//     console.log(obj);
//   })
//   .catch((err) => console.error(err));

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
