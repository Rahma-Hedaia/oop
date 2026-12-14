import type { LibraryItem } from "./LibraryItem.js";

export class Book implements LibraryItem {
  private static nextId = 1;
  readonly id: number;
  private _year!: number;
  private _isBorrowed = false;

  constructor(
    public title: string,
    public author: string,
    year: number,
    public isbn?: string
  ) {
    this.id = Book.nextId++;
    this.year = year;
  }

  get year(): number {
    return this._year;
  }

  set year(value: number) {
    const currentYear = new Date().getFullYear();
    if (!Number.isInteger(value) || value < 1450 || value > currentYear) {
      throw new Error(
        `Invalid year: ${value}. Year must be between 1450 and ${currentYear}.`
      );
    }
    this._year = value;
  }

  get isAvailable(): boolean {
    return !this._isBorrowed;
  }

  markBorrowed(): void {
    if (this._isBorrowed) {
      throw new Error(`Book "${this.title}" is already borrowed.`);
    }
    this._isBorrowed = true;
  }

  markReturned(): void {
    if (!this._isBorrowed) {
      throw new Error(`Book "${this.title}" is not currently borrowed.`);
    }
    this._isBorrowed = false;
  }

  describe(): string {
    const status = this.isAvailable ? "available" : "borrowed";
    return `#${this.id} ${this.title} by ${this.author} (${this._year}) ${status}`;
  }

  static getTotalBooks(): number {
    return Book.nextId - 1;
  }
}