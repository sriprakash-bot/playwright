// 1. Create object
let user = {
  name: "Ramya",
  age: 23
};

console.log(user.name, user.age);

// 2. Add new property
user.city = "Erode";
console.log(user);

// 3. Loop through object
for (let key in user) {
  console.log(key, ":", user[key]);
}

// 4. Destructuring
let { name, age } = user;
console.log("Destructured:", name, age);

// 5. Array of users → print names
let users = [
  { name: "Ramya", age: 23 },
  { name: "Sri", age: 25 }
];
users.forEach(u => console.log(u.name));