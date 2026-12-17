/**
 * Interface in TypeScript
An Interface in TypeScript is a way to define the structure (blueprint) of an object or class.

It specifies what properties and methods an object or class must have, but it does not provide their implementation.

In simple words:

An interface tells us what a class should contain, but the class decides how those things will work.
 * 
 */

interface Bankaccount 
{
    balance : number
    deposit (Amount : number) : void
     Withdrawl (Amount : number) : void


}

class SavingAccount implements Bankaccount
{
    balance : number

    constructor(balance : number)
    {
        this.balance = balance
    }

    deposit(Amount: number): void {

        this.balance += Amount 

        console.log("Amount Credited From Your Bankaccount : " ,Amount)
        
    }
    Withdrawl(Amount: number): void {
        this.balance-=Amount
        console.log("Amount Debited From Your Bankaccount : " , Amount)
        
    }

    showBalance()
    {
        console.log("Total Balnce : " , this.balance)
    }


}
const saveingobj = new SavingAccount(150000)
saveingobj.Withdrawl(50000)
saveingobj.showBalance()
saveingobj.deposit(100000)
saveingobj.showBalance()

/**
 Abstract Class in TypeScript
An abstract class in TypeScript is a class that acts as a blueprint for other classes.

You cannot create an object directly from an abstract class. Instead, other classes extend it and implement its required methods.

Think of it like this:

Abstract class defines what a child class must have.

Child class provides the actual implementation.

Abstract classes can also contain normal properties and methods.
"An abstract class in TypeScript is a base class that cannot be instantiated directly. 
It provides a common structure and can define abstract methods that must be implemented by its derived classes."

 */
