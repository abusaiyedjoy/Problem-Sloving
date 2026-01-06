
// TASK 1: Array Filtering and Mapping

const people = [
  { name: "Alice", age: 25, gender: "female" },
  { name: "Bob", age: 30, gender: "male" },
  { name: "Charlie", age: 35, gender: "male" },
  { name: "Diana", age: 28, gender: "female" },
  { name: "Edward", age: 40, gender: "male" }
];

function filterAndMapNames(peopleArray) {
  return peopleArray
    .filter(person => person.gender !== "female")
    .map(person => person.name);
}

const maleNames = filterAndMapNames(people);
console.log("Male names:", maleNames);

// TASK 2: Object Manipulation

const books = [
  { title: "1984", author: "George Orwell", year: 1949 },
  { title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960 },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925 }
];

function getBookTitles(booksArray) {
  return booksArray.map(book => book.title);
}

const bookTitles = getBookTitles(books);
console.log("Book titles:", bookTitles);

// TASK 3: Function Composition

const square = num => num * num;
const double = num => num * 2;
const addFive = num => num + 5;

function compose(num) {
  return addFive(double(square(num)));
}

const result = compose(3);
console.log("compose(3): 3² = 9, 9 × 2 = 18, 18 + 5 =", result);

// TASK 4: Sorting Objects

const cars = [
  { make: "Toyota", model: "Camry", year: 2015 },
  { make: "Honda", model: "Civic", year: 2018 },
  { make: "Ford", model: "Mustang", year: 2012 },
  { make: "Tesla", model: "Model 3", year: 2020 }
];

function sortCarsByYear(carsArray) {
  return [...carsArray].sort((a, b) => a.year - b.year);
}

const sortedCars = sortCarsByYear(cars);
console.log("Sorted cars:", sortedCars);

// TASK 6: Array Reduction

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function sumEvenNumbers(numArray) {
  return numArray.reduce((sum, num) => {
    return num % 2 === 0 ? sum + num : sum;
  }, 0);
}

const evenSum = sumEvenNumbers(numbers);
console.log("Numbers:", numbers);
console.log("Sum of even numbers:", evenSum);

// TASK 7: Leap Year Checker

function isLeapYear(year) {
  if (year % 400 === 0) return true;
  if (year % 100 === 0) return false;
  if (year % 4 === 0) return true;
  return false;
}

const testYears = [2024, 2025, 2000, 1900, 2100];
testYears.forEach(year => {
  console.log(`${year}: ${isLeapYear(year) ? "Leap Year" : "Not a Leap Year"}`);
});

// TASK 10: Functional Programming - Reduce

const items = [
  { name: "Laptop", quantity: 2, price: 1000 },
  { name: "Mouse", quantity: 5, price: 25 },
  { name: "Keyboard", quantity: 3, price: 75 }
];

function calculateTotalValue(itemsArray) {
  return itemsArray.reduce((total, item) => {
    return total + (item.quantity * item.price);
  }, 0);
}

const totalValue = calculateTotalValue(items);
console.log("Items:", items);
console.log("Total value: $" + totalValue);