const sentence = "The quick brown fox jumps over the lazy dog";
const words = sentence.split(" ");
console.log(words.length);
let longest = "";
for (const w of words) { if (w.length > longest.length) longest = w;}
console.log(longest);
console.log(words.join("-"));

// output: 
// 9
// quick
// The-quick-brown-fox-jumps-over-the-lazy-dog
