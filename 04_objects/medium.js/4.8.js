const students = [
    { name: "Asha", score: 78 },
    { name: "Ravi", score: 82 },
    { name: "Zoya", score: 95 },
    { name: "Aman", score: 64 }
];
let top = students[0];
let total = 0;

for (const s of students) {
    total += s.score;

    if (s.score > top.score) {
        top = s;
    }
}

console.log(top.name, top.score);
console.log(total / students.length);
const passed = [];

for (const s of students) {
    if (s.score >= 70) {
        passed.push(s.name);
    }
}

console.log(passed);


// output:
// Zoya 95
// 79.75
// [ 'Asha', 'Ravi', 'Zoya' ]