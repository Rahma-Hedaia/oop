import { Book } from "./models/Book.js";
import { Member } from "./models/Member.js";
import { Library } from "./models/Library.js";
const library = new Library();

const book1 = new Book("Clean Code", "Robert Martin", 2008, "978-0132350884");
const book2 = new Book("The Pragmatic Programmer", "Andrew Hunt", 1999);
const book3 = new Book("Designing Data-Intensive Applications", "Martin Kleppmann", 2017);
const book4 = new Book("Refactoring", "Martin Fowler", 2018);

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);

const member1 = new Member("Ahmed");
const member2 = new Member("Sara");

library.addMember(member1);
library.addMember(member2);

console.log(book1.describe());

try {
  library.borrowBook(member1.memberId, book1.id);
  library.borrowBook(member1.memberId, book2.id);
  library.borrowBook(member1.memberId, book3.id);
  library.borrowBook(member1.memberId, book4.id);
} catch (error) {
  if (error instanceof Error) {
    console.log(`Error: ${error.message}`);
  }
}

library.returnBook(member1.memberId, book2.id);

console.log(`Available books: ${library.listAvailable().length}`);
console.log(`Total books created: ${Book.getTotalBooks()}`);