//lect 1
//this keyword
const student ={
    name: "harshal",
    age:23,
    eng:95,
    math:93,
    phy:97,
    getAvg(){
        let avg=(this.eng +this.math+ this.phy)/3;
        console.log(avg);
    }
}
student.getAvg();

//lect 2
//try & catch
try{
    console.log(a);
}catch{
    console.log("a is not define")
}

//lect 3
//miscellaneous  topic 
//arrow functions 
console.log("");
const sum =(a,b) =>{
    console.log(a+b);
};
sum(4,7);

const cube=(a)=>{
    console.log(a*a*a);
}
cube(3);

const pow= (a,b) =>{
    console.log(a**b);
}
pow(2,3);

//lect  4
//arrow function   implicit return
console.log("");
const mul= (a,b) => (a*b) ;
console.log(mul(5,10)); 

//lect 5
//set timeout
console.log("");
console.log("hi there!"); 
// setTimeout ( () =>{
//     console.log("Harshal Mulay");
// },400);
console.log("wlecome ");

//lect 6
//set intervel
console.log("");
console.log("hi there!"); 
let id = setInterval ( () =>{
    console.log("Harshal    Mulay");
},1000);
console.log("wlecome ");
clearInterval(id);

//lect 7
//this with Arrow
console.log ("");
const student1 ={
    name: "harshal",
    marks: "95",
    prop:this,  //globel scope
    getName:function(){
        console.log(this);//caller are scope
        console.log(this.name);
    },
    getMark:() =>{
        console.log(this);
        console.log(this.name);//parent ka scope //there parent is student1 their scope is globel
    }
};
student1.getName();
student1.getMark();


//lect 8

//q1
const square=(n) =>(n*n);
console.log(square(5));

//q2

let id22 =setInterval( () =>{
    console.log("Hello world ");
},2000);
setTimeout( () =>{
    clearInterval(id22);
},10000);

