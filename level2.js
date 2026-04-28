// 1. Positive / Negative / Zero
let num = -3;

if (num > 0) {
  console.log("Positive");
} else if (num < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}

// 2. Multiplication table
let tableNum = 5;
for (let i = 1; i <= 10; i++) {
  console.log(`${tableNum} x ${i} = ${tableNum * i}`);
}

// 3. Largest of 3 numbers
let a = 10, b = 25, c = 15;
let largest = a;

if (b > largest) largest = b;
if (c > largest) largest = c;

console.log("Largest:", largest);

// 4. Even numbers (1–20)
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// 5. Count divisible by 3 (1–50)
let count = 0;
for (let i = 1; i <= 50; i++) {
  if (i % 3 === 0) count++;
}

console.log("Divisible by 3 count:", count);