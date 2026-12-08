const nums = [12, 45, 7, 89, 23, 56];
let sum = 0;let max = nums[0];
let min = nums[0];for (const n of nums) { sum += n; if (n > max) max = n;              if (n < min) min = n;
  }console.log(sum, (sum / nums.length).toFixed(2), max, min);
console.log(Math.max(...nums)); 
console.log(Math.min(...nums)); console.log(Math.max(nums)); 


//output:  
// 232 38.67 89 7console.
//89
//7
//NaN