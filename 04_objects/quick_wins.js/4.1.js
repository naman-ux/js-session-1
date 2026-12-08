const book = { title: "Dune", author: "Frank Herbert", year: 1965, read: false };
console.log(`${book.title} by ${book.author} (${book.year})`);
book.read = true;
console.log(book.read);

// output:
// Dune by Frank Herbert (1965)
// true