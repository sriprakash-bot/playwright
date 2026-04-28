// 1. Even/Odd function
function checkEvenOdd(num) {
  return num % 2 === 0 ? "Even" : "Odd";
}
console.log(checkEvenOdd(3));

// 2. Square function
function square(num) {
  return num * num;
}
console.log(square(5));

// 3. Sum of array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}
console.log(sumArray([1, 2, 3, 4]));

// 4. Validate age (>18)
function isEligible(age) {
  return age > 18;
}
console.log(isEligible(20));

// 5. Full name
function fullName(first, last) {
  return first + " " + last;
}
console.log(fullName("Ramya", "D"));