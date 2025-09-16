//q1
function checkLarge(arr){
    let large=0;
    for (let i=0; i<arr.length;i++){
        if(arr[i]>large){
            large=arr[i];
        }
    }
    return large;
}

let arr=[1,2,4,7,3,8,9,2,1,0];
console.log(checkLarge(arr));


//q2
function nstring(str,a,b){
    return str.slice(a,b);
}
str="abcdefghijklmnopqrest";
console.log(nstring(str,0,6));

//q3

function long(arr){
    let long=0;
    let longin;
    for (let i=0; i<arr.length;i++){
        if(arr[i].length>long){
            long=arr[i].length;
            longin=arr[i];
        }
    }
    return longin;
}
let  country = ["Australia", "Germany", "United States of America"];
console.log(long(country));

//q4
console.log("");
function countVowels(str){
    let count=0;
    for (let i=0;i<str.length;i++){
        let n=str[i];
        if(n=='a' || n=='i' || n=='o' || n=='e' || n=='u'){
            count++;
        }
    }
    return count;
}
let nstr="harshal mulay";
console.log(countVowels(nstr));

//q5
console.log("");
function genrateRandom(start,end){
    let diff =end-start;
    let num=Math.floor(Math.random()*diff)+start;
    return num;
}
console.log(genrateRandom(3,9))  