//class
//objects
//methods

import types = require("node:util/types")

/*
1. Class definition
A class is a blueprint used to create objects.

Syntax:

class ClassName {

    methodName() {
        // method implementation
    }
}
2. Object creation
An object is an instance of a class.

Syntax:


typescript
let objectName = new ClassName();

3. Method definition
A method is a function defined inside a class to perform an action.

Syntax:


typescript
methodName() {
    // statements
}
*/
class UserDatails {

    UserCredentials() {
        console.log("Conratulation you logged in successfully")
    }

    addition(n1: number, n2: number) // instance mthod
    {
        var c = n1 + n2
        console.log(c)

    }

    static mul(n3: number, n4: number) //static method
    {
        console.log("mul is ", n3 * n4)

    }
}

const obj1 = new UserDatails()
obj1.UserCredentials()
obj1.addition(15, 20)
UserDatails.mul(25, 5)

//constructor : constructor is a special method that is called when an object of a class is created. It is used to initialize the properties of the class.


class UserData {

    constructor()//default constructor
    {
        console.log("Welcome to Userdats default constructor")
    }
    Add() {
        console.log("Perform Addition")
    }


}
const obj2 = new UserData()
obj2.Add()


class Pdetails {
    P_name: string;
    P_Number: number;
    Email: string;


    constructor(P_Name1: string, P_Number1: number, Email_1: string ) {


        console.log("Welcome in Para_Constructor")
        this.P_Number = P_Number1,
            this.Email = Email_1,
            this.P_name = P_Name1 
        console.log("Welcome in Method1")

    }

   

    p_M1() {
        console.log("Welcome in method")
        console.log(this.P_Number)
        console.log(this.Email)
        console.log(this.P_name)



    }

}


        



    

var ref1 = new Pdetails( "Riya", 4764748585,  "ABC@gmail.com")
ref1.p_M1()
    

