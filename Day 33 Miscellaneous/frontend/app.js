// let  arr=[1,2,3];
// arr.sayHello =()=>{console.log("hello, i am arr")}


// factory function 
// function PersonalMaker(name, age){
//     const person ={
//         name: name,
//         age: age,
//         talk(){
//             console.log(`My name is ${this.name}`);
//         },
//     };
//     return person;
// }



// cunstructors dose't return anything start with capital later 
// function Person(name, age){
//     this.name=name;
//     this.age=age;
// }

// Person.prototype.talk =  function(){
//     console.log(`Hi, my name is ${this.name}`);
// }


//classes
// class Person{
//     constructor(name,age){
//         this.name=name;
//         this.age=age;
//     }

//     talk(){
//         console.log(`Hi, my name is ${this.name}`);
//     }
// }


// let p1 = new Person("adam", 25);
// let p2 = new Person("eve", 25);





// inheritance


class Person{
    constructor(name, age, marks){
        console.log("Person class cunstructor");
        this.name = name;
        this.age = age;
    }
    talk(){
        console.log(`hi my name is ${this.name}`);
    }
}
class Student extends Person {
    constructor(name, age, marks){
        console.log("Student class cunstructor");
        super(name,age);//parent class cuntructor are  call
        this.marks = marks;
    }
    
}

// let stu1 =new Student("adam", 25, 95);


class Teacher extends Person{
    constructor(name, age, subject){
        super(name,age);
        this.subject = subject;
    }
    
}


class Mammal{        //parent class
    constructor(name){
        this.name =name;
        this.type ="warm-blooded";
    }
    eat(){
        console.log(`${this.name} is eating`);
    }
}
class Dog extends Mammal{            //child class of mammal
    constructor(name){
        super(name);
    }
    bark(){
        console.log("woff.....");
    }
}
class Cat extends Mammal{         //child class of mammal
    constructor(name){
        super(name);
    }
    meow(){
        console.log("meow.....");
    }
}