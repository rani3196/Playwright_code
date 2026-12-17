/*
1. What is Polymorphism?
Definition: Polymorphism is an OOP concept in which one thing can have many forms.

In programming, polymorphism allows the same method name or interface to behave differently depending on the object or the arguments passed to it.

Poly = Many

Morphism = Forms

Simple real-life example:

A person can perform different roles:

At home – Parent.

At the office – Employee.

At school – Teacher.

The same person behaves differently depending on the situation.

Similarly, in TypeScript, the same method can perform different operations.
2. Types of Polymorphism
In object-oriented programming, polymorphism is commonly explained using two main types:

Polymorphism

Compile-time Polymorphism

Method overloading

Runtime Polymorphism

Method overriding

Let's understand both one by one.

3. Compile-time Polymorphism (Method Overloading)
Definition: Compile-time polymorphism means defining multiple methods with the same name but different parameter types or numbers of parameters.

The appropriate method signature is determined based on the arguments passed during compilation/type checking.

Example in TypeScript
Suppose we want to add two numbers or concatenate two strings using the same method name add().


typescript
class Calculator {

    add(a: number, b: number): number;
    add(a: string, b: string): string;

    add(a: any, b: any): any {
        return a + b;
    }
}

let obj = new Calculator();

console.log(obj.add(10, 20));

console.log(obj.add("Hello ", "World"));

4. Runtime Polymorphism (Method Overriding)
Important OOP concept
Definition: Runtime polymorphism means a child class provides its own implementation of a method already defined in its parent class.

In simple words, the child class changes the behavior of the parent's method.



 */

class Animal {

    sound(): void {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {

    override sound(): void {
        console.log("Dog barks");
    }
}

class Cat extends Animal {

    override sound(): void {
        console.log("Cat meows");
    }
}

let obj: Animal;

obj = new Dog();
obj.sound();

obj = new Cat();
obj.sound();


class A
 {
    add(n1 : number,n2 : number)
    {
        var c =(n1+n2)
       console.log(c)


    }

 }

 class B extends A
 {
    add(n1 : number,n2 : number)
    {
        var c =(n1*n2)
          console.log(c)
    }

 }

 var obj1 = new B()
 obj1.add(50,60)
  obj1.add(80,60)



