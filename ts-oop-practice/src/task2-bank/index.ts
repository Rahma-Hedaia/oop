import { InsufficientFundsError } from "./errors/InsufficientFundsError.js";
import { InvalidAmountError } from "./errors/InvalidAmountError.js";
import { Bank } from "./models/Bank.js";
import { CurrentAccount } from "./models/CurrentAccount.js";
import { SavingsAccount } from "./models/SavingsAccount.js";


function handleError(error: unknown): void {
  if (!(error instanceof Error)) {
    console.log("An unexpected error occurred.");
    return;
  }

  if (error instanceof InvalidAmountError) {
    console.log(`Invalid Amount Error: ${error.message}`);
  } else if (error instanceof InsufficientFundsError) {
    console.log(error.message);
  } else {
    console.log(`Error: ${error.message}`);
  }
}

const bank = new Bank();

const saraAccount = new SavingsAccount("Sara", 10000, "1234", 0.102);
const omarAccount = new CurrentAccount("Omar", 2000, "5678", 5000);

bank.openAccount(saraAccount);
console.log(
  `Opened ${saraAccount.accountNumber} for ${saraAccount.owner} (Savings, ${saraAccount.currentBalance.toLocaleString()} EGP)`
);

bank.openAccount(omarAccount);
console.log(
  `Opened ${omarAccount.accountNumber} for ${omarAccount.owner} (Current, ${omarAccount.currentBalance.toLocaleString()} EGP, overdraft ${omarAccount.limit.toLocaleString()})`
);

try {
  bank.transfer(saraAccount.accountNumber, omarAccount.accountNumber, 1500, "1234");
} catch (error) {
  handleError(error);
}

try {
  omarAccount.withdraw(6000, "5678");
  console.log(
    `${omarAccount.owner} withdrew 6,000 EGP balance ${omarAccount.currentBalance.toLocaleString()} EGP`
  );
} catch (error) {
  handleError(error);
}

try {
  omarAccount.withdraw(4000, "5678");
} catch (error) {
  handleError(error);
}

try {
  const addedInterest = saraAccount.addMonthlyInterest();
  console.log(`${saraAccount.owner} monthly interest added: ${Math.round(addedInterest)} EGP`);
} catch (error) {
  handleError(error);
}

try {
  omarAccount.deposit(-100);
} catch (error) {
  handleError(error);
}
