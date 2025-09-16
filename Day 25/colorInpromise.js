let h1=document.querySelector("h1");
function changeColor(color,delay){
    return new Promise((resolve, reject )=>{
        setTimeout(()=>{
            h1.style.color=color;
            resolve("color changed!");
        },delay);
    }) ; 
}
changeColor("red",1000)
.then(()=>{
    console.log("red complete");
    return changeColor("green",1000);
})
.then(()=>{
    console.log(" green comlete");
    return changeColor("yellow",1000);
})
.then(()=>{
    console.log("yellow comlete");
    return changeColor("orange",1000);
})
.then(()=>{
    console.log("orange comlete");
})
.catch(()=>{
    console.log("somthing wrong");
})