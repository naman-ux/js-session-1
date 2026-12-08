const list = ["a", "b", "a", "c", "a", "b"];
let countA = 0;const unique = [];
for (const x of list) { if (x === "a") countA++;
     if (!unique.includes(x)) unique.push(x);
    }
    console.log(countA, unique); 
    
    //output:
    // 3 ["a", "b", "c"]