// Solution for Exercise 3: Mixed Types Practice

// Unique category and type names to avoid conflicts
const bookCategories = ["novel", "science", "history"] as const;
type BookCategory = typeof bookCategories[number];

type BookFormat = "digital" | "print";

type Book = {
  title: string;
  author: string;
  year: number;
  category: BookCategory;
  format: BookFormat;
  tags?: string[];
};

function describeBook(book: Book): string {
  let desc = `${book.title} by ${book.author} (${book.year}) [${book.category}] - Format: ${book.format}`;
  if (book.tags && book.tags.length > 0) {
    desc += ` | Tags: ${book.tags.join(", ")}`;
  }
  return desc;
}

function getDigitalBooks(books: Book[]): Book[] {
  return books.filter(book => book.format === "digital");
}


// Example books
const books: Book[] = [
  { title: "The Great Novel", author: "A. Writer", year: 2001, category: "novel", format: "digital", tags: ["classic"] },
  { title: "Science 101", author: "B. Scientist", year: 2015, category: "science", format: "print" },
  { title: "History of Time", author: "C. Historian", year: 1999, category: "history", format: "digital", tags: ["bestseller", "award"] }
];

// Test describeBook
books.forEach(book => console.log(describeBook(book)));

// Test getDigitalBooks
console.log(getDigitalBooks(books));

