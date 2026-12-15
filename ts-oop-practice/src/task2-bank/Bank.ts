import { BankAccount } from "./BankAccount.js";

export class Bank {
  private accounts = new Map<string, BankAccount>();

  openAccount(account: BankAccount): void {
    this.accounts.set(account.accountNumber, account);
  }

  getAccount(accountNumber: string): BankAccount {
    const account = this.accounts.get(accountNumber);
    if (!account) {
      throw new Error(`Account ${accountNumber} not found.`);
    }
    return account;
  }

  transfer(fromNo: string, toNo: string, amount: number, pin: string): void {
    const fromAccount = this.getAccount(fromNo);
    const toAccount = this.getAccount(toNo);

    fromAccount.withdraw(amount, pin);
    toAccount.deposit(amount);
    console.log(`Transfer ${amount.toLocaleString()} EGP ${fromNo} -> ${toNo}: done`);
  }

  getTotalDeposits(): number {
    let total = 0;
    for (const account of this.accounts.values()) {
      total += account.currentBalance;
    }
    return total;
  }
}