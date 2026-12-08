let roll = 0;
let rolls = 0;
while (roll !== 6) { roll = Math.floor(Math.random() * 6) + 1;
 rolls++; console.log("Rolled", roll);
}
console.log(`Got a 6 after ${rolls} rolls`);

//output:
// Rolled 3
// Rolled 5
// Rolled 4
// Rolled 6
// Got a 6 after 4 rolls