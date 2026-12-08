const scores = {
    maths: 78,
    science: 85,
    english: 92,
    history: 64
};

let total = 0;
let count = 0;
for (let subject in scores) {
    total += scores[subject];
    count++;
}
let average = total / count;

console.log("Total:", total);
console.log("Number of subjects:", count);
console.log("Average:", average);


// output:
// Total: 319
// Number of subjects: 4
// Average: 79.75