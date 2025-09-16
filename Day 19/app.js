//lect 1 
function hello(){
    console.log("Hello !");
}
hello();
function printname(){
    console.log("Harshal Mulay");
}
printname();
function isAdult(){
    let age=18;
    if(age>=18){
        console.log("adult");
    }else{
        console.log("not adult");
    }
}
isAdult();

//lect 3
//roll dice q
function rollDice(){
    let num=Math.floor(Math.random()*6)+1;
    console.log(num);
}
rollDice();

//lect 4
//funtion with argumnts
function sum(a,b){
    console.log(a+b);
}
sum(4,6);

//lect 5 
//avrage of 3 no
function avrage3(a,b,c){
    console.log((a+b+c)/3);
}
avrage3(7,8,3);

//lect 6
//create the table given value
function table(n){
    for(let i=1;i<=10;i++){
        console.log(i*n);
    }
}
table(14);

//lect 7
//return key
console.log("");
function add(a,b){
    return a+b;
}
let total=add(5,9);
console.log(total); 

//lect8
//sum 1 to n
console.log("");
function sumOfN(n){
    let sum=0;
    for(let i=0;i<=n;i++){
        sum =sum+i ;
    }
    return sum;
}
console.log(sumOfN(10)); 

//lect 9
//return the concation of alll strings
console.log("");
function concat(arr){
    let final;
    for (let i=0; i<arr.length;i++){
        final +=arr[i];
    }
    return final ;
}
let str=["hi","hello","bye","!"];
console.log(concat(str));

//block scope
{
    let a=10;//a is not access outside the brakets
}
// console.log(a); //they get error


//lect 14
//funcyion variable
const nsum = function(a,b){
    return a+b;
}
console.log(nsum(3,7));

//lect 15 
///heigher order functions
function multipleGreet(func, n){
    for(let i=1;i<=n;i++){
        func();
    }
}

let greet =function (){
    console.log("hello");
}
multipleGreet(greet,2);


//higher order function returns
function oddOrEvenFactory(request){
    if(request=="odd"){
        let odd =function (n){
            console.log(!(n%2==0));
        }
        return odd;
    }else if(request=="even"){
        let even =function (n){
            console.log((n%2==0));
        }
        return even;
    }else{
        console.log("wrong request");
    }
}

let checkEven=oddOrEvenFactory("even");
checkEven(10);


//methods
const calculator={
    add :function(a,b){
        return a+b;
    },
    sub:function(a,b){
        return a-b;
    },
    multi :function(a,b){
        return a*b;
    },
    div :function(a,b){
        return a/b;
    },
    num: 10
}
console.log(calculator.add(4,8));
