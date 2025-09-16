//q1
//deletealloccurrencesofelement ‘num’
let arr=[1,2,3,4,5,6,2,3];
let num=2;
for (let i=0; i<arr.length;i++){
    if (arr[i]==num){
        arr.splice(i,1);
        i--;
    }
}
for (int of arr){
    console.log(int);
}

//q2
console.log("        # find the no of digits in a number");
let num1=287152;
console.log(num1);
let count=0;
while(num1>1){
    num1= Math.floor(num1/10);
    // console.log(num1);
    count++;
}
console.log("digits =",count);

//q3
console.log("       #  find the sum of the digits of num");
let num2=287152;
sum=0;
while(num2>1){
    let add=num2%10;
    sum=sum+add;
    num2= Math.floor(num2/10);
}
console.log("the sum of the digits is ",sum);

//q4
console.log("          #  Print the factorial of anumber n");
let n=7;
console.log("n is = ",n)
let fact=1;
for(let i=1;i<=n;i++){
    if (n==0){
        console.log("factorial of 0 is 1")
        break;
    }
    fact =fact*i;
}
console.log("factorial is : ",fact);

//q5
console.log("      #   largest number in an array");
let newarr=[1,5,3,7,4,8,2,4,2,1,6,0];
let large=0;
for(let i=0;i<newarr.length;i++){
        if(newarr[i]>large){
            large=newarr[i];
        }
}
console.log("the larget num in the array is :",large)