const book = {
    title: "Dune",
    author: "Frank Herbert",
    year: 1965
};
delete book.year;
console.log("year" in book); e
console.log("title" in book); 
console.log(Object.hasOwn(book, "title")); 
console.log("toString" in book); 
console.log(Object.hasOwn(book, "toString"));
console.log(book);


// output:
// false
// true
// true
// true
// false
// { title: 'Dune', author: 'Frank Herbert' }