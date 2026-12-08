const a = [1, 2, 3, 4];
const r = [];
for (let i = a.length - 1;
i >= 0; i--) { r.push(a[i]);
}console.log(r, a);

const b = a.reverse();
console.log(a, b === a);

// output:
// [ 4, 3, 2, 1 ] [ 1, 2, 3, 4 ]
// [ 4, 3, 2, 1 ] true