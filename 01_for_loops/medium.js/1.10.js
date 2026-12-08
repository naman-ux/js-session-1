let sum = 0;let last = 0;
for (let i = 1; i <= 50; i++){
      if (i % 3 === 0) continue; 

sum += i; last = i; if (sum > 100) break;    //output: 17 108
}console.log(last, sum);