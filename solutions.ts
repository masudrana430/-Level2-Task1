// Problem 1: Filter Even Numbers
function filterEvenNumbers(numbers: number[]): number[] {
  return numbers.filter(function (number) {
    return number % 2 === 0;
  });
}



// Problem 2: Reverse String
function reverseString(text: string): string {
  return text.split("").reverse().join("");
}

// Problem 3: Type Checking
type StringOrNumber = string | number;

function checkType(value: StringOrNumber): string {
  if (typeof value === "string") {
    return "String";
  } else {
    return "Number";
  }
}


// Problem 4: Get Property from Object
function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}

// Problem 5: Toggle Read Status
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

function toggleReadStatus(book: Book): Book & { isRead: boolean } {
  return {
    title: book.title,
    author: book.author,
    publishedYear: book.publishedYear,
    isRead: true,
  };
}



// Problem 6: Person and Student Class
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return "Name: " + this.name + ", Age: " + this.age + ", Grade: " + this.grade;
  }
}



// Problem 7: Get Intersection of Two Arrays
function getIntersection(firstArray: number[], secondArray: number[]): number[] {
  return firstArray.filter(function (number) {
    return secondArray.includes(number);
  });
}