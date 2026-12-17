/*Inheritance in JavaScript (Simple Explanation)
Inheritance means one class can use the properties and methods of another class.

In simple words:

👉 A child class can access the properties and methods of a parent class without writing them again.

1. Real-life example
Think about a family:

Parent has a name and some skills.

Child can inherit some characteristics from the parent.

Similarly, in JavaScript, a child class can inherit properties and methods from a parent class.*/

class EmpDetails
{
    Name : string
    Salary : number

    constructor(Name : string, Salary :number)
    {
        this.Name = Name
        this.Salary = Salary


    }
    DisplayEmpDetails() : void
    {
        console.log(`Name : ${this.Name}`)
        console.log(`Salary :  ${this.Salary}`)
    }

}

class DevDetails extends EmpDetails
{
    programming_lang : string

  constructor(
   Name : string ,
    Salary :number,
 
    programming_lang :string
  ){
  super(Name,Salary)//super keyword is used to call the constructor of the parent class
  
    this.programming_lang = programming_lang
  
}

DisplayDevDetails() : void
{
    console.log(`Name : ${this.Name}`)
    
    console.log(`Salary : ${this.Salary}`)
    
    console.log(`programming_lang : ${this.programming_lang}`)
}
   
       
    }

    var refchild = new DevDetails("Rani" , 4545124589 , "Typescript")
    //refchild.DisplayEmpDetails()
    refchild.DisplayDevDetails()

    class ABC
    {

        M1(){
        console.log("Parent")
        }
    }
    class DFE extends ABC
    {
        M2(){
        console.log("Child")
        }
        
    }

    var Ref1 = new DFE()
    Ref1.M2()
    Ref1.M1()

// Multilevel Inheritance

/*Multilevel Inheritance in TypeScript
Multilevel inheritance is a type of inheritance where one class inherits from another class, and a third class inherits from the second class.

In simple words, inheritance happens in a chain.*/

class Grandparent 
{

    name : string 
    age : number

    constructor(name : string , age : number)
    {
        this.name = name
        this.age =age

    }

    M1()
    {

        this.name = "Vidya"
         this.age = 25
        console.log(`name and age is : ${this.name},${this.age }`)

    }



}

class parent extends Grandparent
{

    Email  : string

    constructor(
        name : string ,
         age : number,
           Email  : string
        )
    {
       super(name , age  )

       this.Email = Email

    }

   

   


    M2() 
    {
        this.name = "Rina"
         this.age = 24
         this.Email = "Rani@gmail.com"
        console.log(`name and age is : ${this.name},${this.age},${this.Email }`)

    }

    

}

class child extends parent
{

    profession :string

 constructor(name : string ,
         age : number,
         Email : string,
        profession :string
        )
    {


         super(name,age,Email)
         this.profession = profession

    }

   

   



    M3() 
    {

          this.name = "Akash"
         this.age = 24
          this.Email = "Akash@gmail.com"
         this.profession = "Software Engineer"
        
        console.log(`name and age is : ${this.name},${this.age},${this.Email},${this.profession }`)

    }




}

var Ref2 = new child("Rina" , 24 ,"Tina@gmail.com","Software Engineer" )
Ref2.M3()
Ref2.M2()
Ref2.M1()


/*Hierarchical Inheritance in TypeScript
Hierarchical inheritance is a type of inheritance where multiple classes inherit from a single parent class.

In simple words, one parent class can have multiple child classes.*/
// Parent class

class Parent {
    name: string;
    age: number;
    constructor() {
        this.name = "Rina";
        this.age = 25;
    }

    M1() {
        console.log(this.name, this.age);
    }
}

// First child class
class Child1 extends Parent {
    M2() {
        console.log("Child 1 method");
    }
}

// Second child class
class Child2 extends Parent {
    M3() {
        console.log("Child 2 method");
    }
}

// Third child class
class Child3 extends Parent {
    M4() {
        console.log("Child 3 method");
    }
}

// Object creation
let obj1 = new Child1();
let obj2 = new Child2();
let obj3 = new Child3();

obj1.M1();
obj1.M2();

obj2.M1();
obj2.M3();

obj3.M1();
obj3.M4();

/*1. What is Multiple Inheritance?
Definition: Multiple inheritance is a type of inheritance in which one child class inherits properties and methods from two or more parent classes.
2. What is the Diamond Problem?
Definition: The diamond problem occurs in multiple inheritance when a child class inherits from two parent classes that share the same common parent class.

Both parent classes inherit the same method from the grandparent, creating ambiguity about which method the child should use.

Diamond problem diagram
A (Grandparent)

M1()

B (Parent 1)

C (Parent 2)

D (Child)

Which M1() should execute?

How does the diamond problem occur?
Consider this example:

Class A contains method M1().

Class B inherits class A.

Class C also inherits class A.

Class D inherits both B and C.
Now class D can receive the same method through two different inheritance paths:

D → B → A

D → C → A

The problem: If B and C override M1() differently, which version should D use?

This ambiguity is called the Diamond Problem.
*/




