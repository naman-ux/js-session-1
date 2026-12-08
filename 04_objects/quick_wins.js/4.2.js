const key = "author";
const book = {
    title: "Dune",
    author: "Frank Herbert"}
console.log(book[key]);
book["page count"] = 412;
console.log(book["page count"]);


//output: 
// Frank Herbert
// 412