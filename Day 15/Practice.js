//Q1
let num=40;
if (num%10==0){
    console.log("good");

}else {
    console.log("bad");
}

// // Q2
// let uname=prompt("Enter your name ");
// let uage=prompt("Enter your age ");
// alert(`${uname} is ${uage} years old`);

//Q3
let month=3;
switch (month){
    case 1:
        console.log("january", "February","Margh");
        break;
    case 2:
        console.log("April", "May","June");
        break;
    case 3:
        console.log("july", "August","September");
        break;
    case 4:
        console.log("October", "November","December");
        break;
    default:
        console.log("Wrong Month");
}

//Q4
let str="applee";
if((str[0]=='a' || str[0]=='A' )&& str.length>5){
    console.log("golden string");
}else{
    console.log("not golden");
}

//Q5
let num1=7;
let num2=5;
let num3=68;

if(num1>num2){
    if(num1>num3){
        console.log(`${num1} is the grater`);
    }else {
        console.log(`${num3} is the grater`);
    }
}else{
    if(num2>num3){
        console.log(`${num2} is the grater`);
    }else {
        console.log(`${num3} is the grater`);
    }
}

//Q6
let no1=32;
let no2=47852;
if ((no1%10)==(no2%10)){
    console.log("numbers have the same last digit which is ",no1%10);
}else{
    console.log("numbers not have the same last digit ");
}