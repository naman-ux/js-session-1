const scores = {
    maths: 78,
    science: 85,
    english: 92,
    history: 64
};

console.log(Object.keys(scores).length);
let sum = 0;
for (const v of Object.values(scores)) {
    sum += v;
}
console.log(sum);
for (const [subject, mark] of Object.entries(scores)) {
    console.log(`${subject}: ${mark}`);
}

// output:
// 4
// 319
// maths: 78
// science: 85
// english: 92
// history: 64