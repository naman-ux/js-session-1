let n = 987654;
let digits = 0;
while (n > 0) { n = Math.floor(n / 10);
digits++;}
console.log(digits);   //output: 6