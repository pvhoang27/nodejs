const SuperHero = require("./super-hero");

const batman = new SuperHero("Batman");
console.log(batman.getName()); // Output: Batman

batman.setName("The Dark Knight");

console.log(batman.getName()); // Output: The Dark Knight

const superman = new SuperHero("Superman");
console.log(superman.getName()); // Output: Superman