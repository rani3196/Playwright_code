/*
Encapsulation in TypeScript
Encapsulation is one of the four main principles of Object-Oriented Programming (OOP).

Encapsulation means wrapping data (properties) and methods (functions) together inside a class and restricting direct access to the internal data.

In TypeScript, we achieve encapsulation using access modifiers:

public – Accessible from anywhere.

private – Accessible only inside the same class.

protected – Accessible inside the same class and its child classes.

Employee Class

Encapsulated data

private salary
Protected data
Controlled access

Getter

getSalary()

Read data

Setter

setSalary()

Update data

External code

Can access salary only through controlled methods
 */

class student {
    private Marks: number = 0

    //getter
    get marks(): number {
        return this.Marks

    }

    //setter
    set marks(value: number) {

        if (value > 0 && value <= 100) {
            this.Marks = value
        }

        else if (value < 0) {
            console.log("invalid marks")
        }


    }




}
const student_Ref = new student()
// Calling setter like a property
student_Ref.marks = 90 // we are accessing properties by using getter setter method 

// Calling getter like a property
console.log(student_Ref.marks); // 90


class Employee {
    private Sal: number
    public name: string


    constructor(Sal: number, name: string) {
        this.name = name
        this.Sal = Sal

    }

    get Salary() {
        return this.Sal
 }

    set(val: number) {

        if(val>0) {
       this.Sal= val 
        }
        else {
        console.log("Invalid salary");
    }
}
}

const EmpRef = new Employee(150000, "Rani")
console.log(EmpRef.name)
console.log(EmpRef.Salary)

/**
 * Promise in TypeScript
A Promise in TypeScript is an object that represents the eventual completion or failure of an asynchronous operation.

In simple words:

Imagine you order food online.

You place an order.

The restaurant accepts your order.

The food is prepared.

You either receive your food or the order gets cancelled.
A Promise has three states:

Pending: Initial state. Operation is not completed.

Fulfilled: Operation completed successfully.

Rejected: Operation failed.
 */




