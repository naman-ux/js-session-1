const text = "JavaScript is awesome";
let vowels = 0;
for (let i = 0; i < text.length; i++){
 const ch = text[i].toLowerCase();
  if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") { vowels++; }
}console.log(vowels);


//output: 8
