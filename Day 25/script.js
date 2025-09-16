//lect 2 
//call stack
function one(){
    return 1;
}

function two (){
    return one() + one();
}

function three(){
    let ans= two() + one();
    console.log(ans);
}
// three();

// lect 4
// js is single threaded
setTimeout(()=>{
    console.log("Harshal Mulay"); 
},2000);
//timeout are use the brwoser for wait

console.log("helllo.....")