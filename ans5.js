const books = [
  [101, "The Alchemist", "Paulo Coelho", "Fiction", 320, 4.7],
  [102, "To Kill a Mockingbird", "Harper Lee", "Classic", 281, 4.8],
  [103, "1984", "George Orwell", "Dystopian", 328, 4.6],
  [104, "Sapiens", "Yuval Noah Harari", "History", 443, 4.9],
  [105, "The Great Gatsby", "F. Scott Fitzgerald", "Classic", 180, 4.5],
  [106, "Atomic Habits", "James Clear", "Self-Help", 320, 4.9],
  [107, "The Catcher in the Rye", "J.D. Salinger", "Classic", 214, 4.3],
  [108, "Harry Potter", "J.K. Rowling", "Fantasy", 410, 4.9],
  [109, "The Power of Habit", "Charles Duhigg", "Self-Help", 371, 4.6],
  [110, "The Hobbit", "J.R.R. Tolkien", "Fantasy", 310, 4.7],
];

output=books.find((eachElement)=>(eachElement[1]=="The Hobbit"))
console.log(output)
