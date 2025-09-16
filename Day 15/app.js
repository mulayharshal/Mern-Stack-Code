// //let2
// console.log("Hi My name is Harshal");
// console.log("Now i learn The JavaScript");
// let a= 10;
// let b= 50;
// let sum= a+b;
// console.log(sum);

// //this is the comment


//let 3
let pencilPrice =10;
let eraserPrice = 5;
// let output="The total price is :"+(pencilPrice+eraserPrice)+" Rupees";
let output=`The total price is : ${pencilPrice+eraserPrice} Rupees`;
console.log(output);

//lect 4
//opraters
let a=10;
let b=5;
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);
console.log(a**b);
console.log(a++);
console.log(++a);

//lect 5
let age = 20;
console.log(age>18);

//Practice Q
let size='M';
if(size=='XL'){
    console.log("popcorn price is 250");
}else if(size==='L'){
    console.log("popcorn price is 200");
}else if(size==='M'){
    console.log("popcorn price is 100");
}else if(size==='S'){
    console.log("popcorn price is 50");
}else{
    console.log("thise is not avaliable");
}

//Q
let hname="apple";

if (hname[0]=='a' && hname.length>3){
    console.log(`${hname} is good string`);

}else{
    console.log(`${hname} is not good string`);
}

//Q
//switch

let day=5;
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("wensday");
        break;  
    case 4:
        console.log("thursday");
        break;
    case 5:
        console.log("friday");
        break;
    case 6:
        console.log("saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("wrong day");
}


// alert("this is new alert");

console.log(" this is the simple log");
console.error("this is the error msg");
console.warn("This is the worn")
let fname = prompt("enter your name : ");
console.log(fname);