//! typescript
//: js + static type

//* data types
// number
// string
// boolean
// null
// undefined
// enum

// any
// unknown

// variable declaration methods
// let const var

let a = 12; // a type is defined to 'number'

// a=''    // type 'string' not assignable to type 'number'

console.log(a);

let b; // b type is defined to 'any'
b = 23; // can be assigned any type
b = "john"; // can be assigned any type

let c: number;
c = 22;
// c = "john" // type 'string' not assignable to type 'number'
// or,
let d: number = 34;

//? string
let c1: string = "";

//? boolean
let d1: boolean = false;

//? null
let e: null;

//? undefined
// let f: undefined = 23; // Type '23' is not assignable to type 'undefined'
// so,
let f: undefined;

// // any
// // unknown
// let f1: any = 33;
// f1 = "any";
// f1 = 34;
// console.log(f1.toUpperCase()); // any throws error in runtime

// let g: unknown;
// g = 45;
// g = "";
// g = 34;
// if (typeof g === "string") {
//   console.log(g.toUpperCase()); // unknown throws error in compile time
// }

//? string.chatAt()
//? string.padStart()
//? string.padEnd()

//? array
let array1 = []; // any type of an array
let array2: number[] = []; // number type of an array

// array2.push(""); // Argument of type 'string' is not assignable to parameter of type 'number'

let array3: Array<string> = []; // ~ array3: string[];  // It is generic type array declaration

//? tuple
// user => [name, email, password]
let user_tuple: [string, string, string, boolean] = ["", "", "", true];

//? enum
// numbered enum
enum Role {
  ADMIN,
  USER = 10,
  SUPER_ADMIN = "John",
  MEMBER = 20,
  TECHNICAL,
}

console.log("Admin:", Role.ADMIN);
console.log("User:", Role.USER);
console.log("Super_Admin:", Role.SUPER_ADMIN);
console.log("Member:", Role.MEMBER);
console.log("Technical:", Role.TECHNICAL);

let user_tuple1: [string, string, Role] = ["apple", "ball", Role.ADMIN];
console.log(user_tuple1);

let user: { name: string; email: string; pass: string } = {
  name: "john",
  email: "john@gmail.com",
  pass: "12345",
};

// let user2: { name: string; email: string; pass: string } = {
//   name: "john",
//   email: "john@gmail.com",
//   pass: "54321",
// }

// Instead of this use interface:
//! interface
//:  is a powerful feature used to define the "shape" or a "contract" that objects, functions, or classes must follow.

interface Users {
  name: string;
  email: string;
  readonly pass: string;
  bankDetail?: string; // optional property
}

let user1: Users = {
  name: "john",
  email: "john@gmail.com",
  pass: "12345",
  bankDetail: "35K",
};

let user2: Users = {
  name: "jenny",
  email: "jenny@gmail.com",
  pass: "54321",
};

// user1.pass = "333"; // cannot assign to read-only property

console.log(user1);
console.log(user2);

// inherit the Users interface to Users1 interface to reuse:
interface Users1 extends Users {
  role: Role;
}

let user3: Users1 = {
  name: "jenny",
  email: "jenny@gmail.com",
  pass: "54321",
  role: Role.ADMIN,
};
console.log(user3);

//? utility type
//: are predefined generic types that help perform common type transformations, allowing developers to construct new types based on existing ones with ease and improved type safety.
let user4: Required<Users> = {
  name: "Harry",
  email: "harry@gmail.com",
  pass: "121212",
  bankDetail: "40K",
};
console.log(user4);

//? function types
const add = (a: number, b: number): number => {
  //():number => defines return type for function
  return a + b;
};
add(12, 34);
// add("a", "b"); //argument of type 'sting' is not assignable to parameter of type 'number'

// return types
// //? void
// const greet = (name: string) => {
//   console.log("hello", name);
// };
//or,
//? void
const greet = (name: string): void => {
  console.log("hello", name);
};

//? number
const add1 = (a: number, b: number): number => {
  //():number => defines return type for function
  return a + b;
};

// string, boolean, and so on...

//? never
//: is use to throw error.
// const neverFunc = () => {
//   console.log("hello");
//   throw "Hello";
// };
//or,
const neverFunc = (): never => {
  console.log("hello");
  throw "Hello";
};

//TODO
interface Studs {
  name: string;
  email: string;
}

const std = (name: string, email: string): Studs => {
  // (): Studs => return type is Studs which is interface
  return { name, email };
};

console.log(std("John", "john@gmail.com"));

//---
//TODO: Do opposite for above i.e. take parameter interface and return name or email

const std1 = (student: Studs): string => {
  return student.name;
};
console.log(std1({ name: "Jenny", email: "jenny@gmail.com" }));

//! union [ | ] and intersection [ & ]

//? union
let id: string | number;
id = "1";
id = 2;

//! type alias
//: used to define user-type
type ID = string | number;
let id1: ID;
id1 = "1";
id1 = 2;

//---

type STATUS = "error" | "success";
let resStatus: STATUS;
resStatus = "error";
resStatus = "success";

//---
// object type
type UserType = {
  name: string;
  email: string;
  pass: string;
  phone?: string;
};

const user10: UserType = {
  email: "",
  name: "",
  pass: "",
};

//? intersection
type A = {
  a: string;
};

type B = {
  b: string;
};

let ab: A & B = {
  a: "",
  b: "",
};

//or,
type A_and_B = A & B;
let ab1: A_and_B = {
  a: "",
  b: "",
};

// We cannot use extends keyword between two type, as we used between two interfaces. We have to use intersection.
interface IA {
  a: string;
}
interface IA {
  b: string;
}
let ia: IA = {
  a: "",
  b: "",
};
// Like this, we cannot use above in type.

//Define function type:
type FunctionType = (x: number, y: number) => number;
const sub: FunctionType = (a, b) => {
  return a - b;
};

// class
class Person {
  public name: string;
  protected email: string;
  private password: string;

  constructor(name: string, email: string, password: string) {
    this.name = name;
    this.email = email;
    this.password = password;
  }
}

interface IPerson {
  name: string;
  email: string;
  password: string;
  getPassword: () => string;
  getEmail: () => string;
}

//? implements:

class Person1 implements IPerson {
  name: string;
  email: string;
  password: string;

  constructor(name: string, email: string, password: string) {
    this.name = name;
    this.email = email;
    this.password = password;
  }

  getEmail() {
    return this.email;
  }

  getPassword() {
    return this.password;
  }
}

//! generic type

// interface IBox {
//   value: string;
// }
// interface INumBox {
//   value: number;
// }
// let str_box: IBox = {
//   value: "str box",
// };
// let num_box: INumBox = {
//   value: 1,
// };
// interface IObjBox {
//   value: { x: number; y: number };
// }
// let box = {
//   value: {
//     x: 1,
//     y: 1,
//   },
// };
//or,

interface IBox<T> {
  value: T;
}
let str_box: IBox<string> = {
  value: "str box",
};
let num_box: IBox<number> = {
  value: 1,
};
let box: IBox<{ x: number; y: number }> = {
  value: {
    x: 1,
    y: 1,
  },
};

console.log(str_box);
console.log(num_box);
console.log(box);

//---

const getFirstElem = (arr: number[]): number => {
  return arr[0];
};
console.log(getFirstElem([12, 3, 45]));

//or,
const getFirstElement = <T>(arr: T[]): T => {
  return arr[0];
};
console.log(getFirstElement<number>([12, 3, 45]));
console.log(getFirstElement<string>(["1", "2"]));
