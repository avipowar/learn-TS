import type { NonRelativeNameResolutionCache } from "typescript"

let number: number[] = [1, 2, 3,]
let names : string[] = ["Keshva", "Madhav", "Damodar", "Shyamsundar"]

names.push("avi")

let users : {name : string, age: number}[] = [
    {name: "abi", age: 20}
]

let data: (string | number| {avi: number})[] = [1, "abi", {avi: 10}]


type User = {
    id: number,
    name : string
}

let user2: User[] = [{id: 1, name: "avi"}]


// A tuple is:
// A fixed-length array where each position has a specific type.

let album: [string, number, string] = ["Mantra", 20, "Radhika Das",];
album.push("avi")

// console.log(album)



// object

type Mentor = {
  readonly id: number;
  name: string;
  age: number;
  teaches: (sub: string[]) => void;
  address?: {
    street: string;
    pin: number;
  };
};

let mentor: Mentor = {
id: 4,
  name: "Anirudha",
  age: 28,
  teaches: function(this: Mentor, sub : string[]) {
    console.log(`${this.name} teaches: ${sub.join(", ")}`);
  },
    
}

mentor.teaches(["math"])

mentor.age = 20
mentor.address?.pin



// Functions
function calculatePrice(team: string): number {
  if (team.toLowerCase() === "rr")
    return 15e10; //15,000 Cr

  if (team.toLowerCase() === "rcb")
    return 18e10; //18,000 Cr

  if (team.toLowerCase() === "csk")
    return 500_000; // 5 L
    
  return NaN;
}

function add(a: number, b: number): number {
    return a + b
}

let mul = (a: number, b: number): number =>  {
    return a * b
}
// optonal age
function greet(name : string, age?: number,){
    console.log(name , age)
}


type Team = {
    name : string,
    getPrice: (multipier : number) => number
}

const rr: Team = {
    name: "RR",
    getPrice(aha) {
        return aha * 10
    }
}

console.log(rr.getPrice(10))




// type Inference
// Type Inference = TypeScript automatically guessing the type

let a = 10


let object = {name : "Avi"}
object.name = "avi"


