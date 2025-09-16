///q1
function arrayAverage(arr){
    let sum=0;
    for (let i=0;i<arr.length;i++){
        sum+=arr[i];
    }
    let avg=sum/arr.length;
    console.log(avg);
};
let arr=[1,2,87,54,33,12,45];
arrayAverage(arr);

function isEven(n){
    if (n%2==0){
        console.log("even");
    }else{
        console.log("not even");
    }
}
isEven(23);