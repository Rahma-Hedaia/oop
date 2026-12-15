import { InvalidAmountError } from "../errors/InvalidAmountError.js";
import { InsufficientFundsError } from "../errors/InsufficientFundsError.js";

export class BankAccount {
  private static nextAccountNumber = 1001;
  readonly accountNumber: string;
  protected balance: number;
  #pin: string;
  private transactions: string[] = [];

  constructor(
    public owner: string,
    initialBalance: number,
    pin: string
  ) {
    if (initialBalance < 0) {
      throw new InvalidAmountError("Initial balance cannot be negative.");
    }
    this.accountNumber = `EG-${BankAccount.nextAccountNumber++}`;
    this.balance = initialBalance;
    this.#pin = pin;
  }

  get history(): readonly string[] {
    return this.transactions;
  }

  get currentBalance(): number {
    return this.balance;
  }

  verifyPin(pin: string): boolean {
    return this.#pin === pin;
  }

  protected log(message: string): void {
    this.transactions.push(message);
  }

  protected validateAmount(amount: number): void {
    if (Number.isNaN(amount) || amount <= 0) {
      throw new InvalidAmountError(`Invalid amount: ${amount}. Amount must be greater than 0.`);
    }
  }

  protected ensureValidPin(pin: string): void {
    if (!this.verifyPin(pin)) {
      throw new Error("Invalid PIN.");
    }
  }

  deposit(amount: number): void {
    this.validateAmount(amount);
    this.balance += amount;
    this.log(`Deposited ${amount} EGP (balance: ${this.balance} EGP)`);
  }

  withdraw(amount: number, pin: string): void {
    this.validateAmount(amount);
    this.ensureValidPin(pin);

    if (amount > this.balance) {
      throw new InsufficientFundsError(
        `Insufficient Funds: needed ${amount}, available ${this.balance}`
      );
    }

    this.balance -= amount;
    this.log(`Withdrew ${amount} EGP (balance: ${this.balance} EGP)`);
  }
}