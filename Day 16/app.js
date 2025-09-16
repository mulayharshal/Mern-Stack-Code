//lect 2
let msg="    hello    ";
console.log(msg);
console.log(msg.trim());

// let pass=prompt("enter your passw")
// console.log(pass.trim());

//lect 3


//let 4
let myName ="Harshal Mulay";
console.log(myName.toUpperCase());
console.log(myName.toLowerCase());

//lect 5
let str="ILove Coding";
console.log(str.indexOf("Love"));
console.log(str.indexOf("C"));
console.log(str.indexOf("j"));
console.log(str.indexOf("o"));

//lect 6
//method chaining
let mssg="    hello    ";
console.log(mssg)
let newmssg=mssg.trim().toUpperCase();
console.log(newmssg);

//lect 7 
//slice
let fNmae="Harshal Mulay ";
console.log(fNmae.slice(3,9));

//lect 8
//replace
console.log(fNmae.replace("a","x"));
//repeat
console.log(fNmae.repeat(5));

//lect 9
//pQ1
let msgg="help";
console.log(mssg.trim().toUpperCase());
//pQ2
let newName="ApnaCollege";
console.log(newName.slice(4,9));
console.log(newName.indexOf("na"));
console.log(newName.replace("Apna","Our"));
//pQ3
let nname=newName.slice(4);
console.log(nname.replace("ll","tt"));

//lect 10
//array
let students=["harshal","Mulay","HM"];
console.log(students);

//lect 11
//visualising
let num=[2,4,6,8];
console.log(num[3]);
console.log(num.length);

//lect 12
//creating array
let arr=["harshal",90,"mulay","hm",3,2];
console.log(arr);
let narr=[];
console.log(narr);

//lect 13
//array mutable
let fruits=["mango","apple","litchi"];
console.log(fruits);
fruits[1]="pineapple";
console.log(fruits);
fruits[10]="papaya";
console.log(fruits);

//lect 14
//array methodds
let cars=["audi","bmw","maruti","xuv"];
console.log(cars);
cars.push("toyouta");
console.log(cars);
cars.pop();
console.log(cars);
cars.unshift("toyouta");
console.log(cars);
cars.shift("toyouta");
console.log(cars);

//lect 15
//quation
let month=['january','july','march','august'];
month.shift();
month.shift();
month.unshift('july','june');
console.log(month);   

//lect 16
//indexof
console.log(cars.indexOf("bmw"));
//includes
console.log(cars.includes("xuv"));

//lect 17
//concatention
let primary=['red','yellow','blue'];
let secondary=['orange','green','violet'];
let all=primary.concat(secondary);
console.log(all);
//reverse
primary.reverse();
console.log(primary);

//lect 18
//slice
console.log(all.slice(3,5));

//lect 19
//splice
let color=['red','yellow','blue','orange','pink','white'];
color.splice(0,1,'black','grey')
console.log(color);

//lect 20
//sort
let days=['monday','sunday','wensday','tuesday'];
days.sort();
console.log(days)
color.sort();
console.log(color);
let marks=[99,89,67,47,100];
marks.sort();
console.log(marks);

//lect 21
//q1
let nmonth=['january','july','march','august'];
nmonth.splice(0,2,'july','june');
console.log(nmonth);
//q2
let lang=['c','c++','html','javascript','python','java','c#','sql'];
lang.reverse();
console.log(lang.indexOf("javascript"))

//lect 22
//array refernces
let arr1=['a','b'];
let arr2=arr1;
console.log(arr2);
arr2.push('c');
console.log(arr1);
console.log(arr2);
console.log(arr1== arr2);

//lect 25
let tic=[['x',null,'o'],
        [null,'x',null],
        ['o',null,'x']];
console.log(tic);
tic[0][1]='o';
console.log(tic);