let arr = [1, 2, 3, 4, 5];

// 1. Print all values
arr.forEach(num => console.log(num));

// 2. Sum of array
let sum = 0;
for (let num of arr) {
  sum += num;
}
console.log("Sum:", sum);

// 3. Largest number
let max = arr[0];
for (let num of arr) {
  if (num > max) max = num;
}
console.log("Max:", max);

// 4. Filter even numbers
let evenNumbers = arr.filter(num => num % 2 === 0);
console.log("Even Numbers:", evenNumbers);

// 5. Double using map
let doubled = arr.map(num => num * 2);
console.log("Doubled:", doubled);