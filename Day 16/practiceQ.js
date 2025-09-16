//q1
let arr=[7,9,0,-2];
let n=3;
console.log(arr.slice(0,n));

//q2
let arr2=[7,9,0,-2];
let n2=3;
console.log(arr.slice(-n2));

//q3
let arr3=[];
if (arr3.length==0){
    console.log("array is null");
}else{
    console.log("array is not null");
}

//q4
let ch='Harshal';
let ind=2;
console.log(ch[ind]==ch[ind].toLowerCase());

//q5

// let nn=prompt("please enter your name");
// console.log(`original string = ${nn}`);
// console.log(`original string = ${nn.trim()}`);

//q6
let num=[1,3,5,9];
let item=3;
if (num.indexOf(item)!= -1){
    console.log("exist");
}else{
    console.log("not exist");
}