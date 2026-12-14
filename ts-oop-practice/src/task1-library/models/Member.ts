import { Book } from "./Book.js";

export class Member {
  static readonly MAX_BOOKS = 3;
  private static nextMemberId = 1;
  readonly memberId: number;
  private borrowed: Book[] = [];

  constructor(public name: string) {
    this.memberId = Member.nextMemberId++;
  }

  get borrowedCount(): number {
    return this.borrowed.length;
  }

  borrowBook(book: Book): void {
    if (this.borrowed.length >= Member.MAX_BOOKS) {
      throw new Error(
        `${this.name} cannot borrow more than ${Member.MAX_BOOKS} books`
      );
    }
    book.markBorrowed();
    this.borrowed.push(book);
  }

  returnBook(book: Book): void {
    const index = this.borrowed.findIndex((b) => b.id === book.id);
    if (index === -1) {
      throw new Error(`${this.name} did not borrow "${book.title}".`);
    }
    book.markReturned();
    this.borrowed.splice(index, 1);
  }
}