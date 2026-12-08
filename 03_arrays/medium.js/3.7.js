const evens = [];for (let i = 1; i <= 20; i++) {
     if (i % 2 === 0) evens.push(i);
    }
    console.log(evens);

   const all = [];
   for (let i = 1;
     i <= 20; i++) all.push(i);
     console.log(all.filter(x => x % 2 === 0));

// output:
//      [
//    2,  4,  6,  8, 10,
//   12, 14, 16, 18, 20
// ]
// [
//    2,  4,  6,  8, 10,
//   12, 14, 16, 18, 20
// ]
