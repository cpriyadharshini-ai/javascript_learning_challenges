/*Challenge 05 – Object Methods
Create an object called bankAccount:
Properties:
- accountHolder: "Priya"
- balance: 10000
Methods:
1. deposit(amount) – Add the amount to the balance.
2. withdraw(amount) – Subtract the amount from the balance.
3. checkBalance() – Print the current balance.
Test:
bankAccount.deposit(2000);
bankAccount.withdraw(3000);
bankAccount.checkBalance();*/
const bankAccount={
    accountHolder: "Priya",
    balance: 10000,
    deposit: function(amount){
        this.balance=amount+this.balance;
    },
    withdraw: function(amount) {
        this.balance=this.balance-amount;
    },
    checkBalance: function(){
        console.log(this.balance);
    }
};
bankAccount.deposit(2000);
bankAccount.withdraw(3000);
bankAccount.checkBalance();