const queue = ["Asha", "Ravi"];
queue.push("Zoya");
console.log(queue);
const left = queue.pop();
console.log(left, queue);
queue.unshift("Dev");
console.log(queue);
const served = queue.shift();
console.log(served, queue);

// //output:
// [ 'Asha', 'Ravi', 'Zoya' ]
// Zoya [ 'Asha', 'Ravi' ]
// [ 'Dev', 'Asha', 'Ravi' ]
// Dev [ 'Asha', 'Ravi' ]