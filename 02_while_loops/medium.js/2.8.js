let n = 12345;
let reversed = 0;
while (n > 0) { reversed = reversed * 10 + (n % 10);
n = Math.floor(n / 10);
}console.log(reversed);

//output: 54321