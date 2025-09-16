let btn=document.querySelector("button"); 
let h1=document.querySelector("h1"); 
let div=document.querySelector("div");


btn.addEventListener("click",function(){
    h1.innerText=getRandom();
    div.style.backgroundColor=getRandom();
});

function getRandom(){
    let red=Math.floor(Math.random()*255);
    let g=Math.floor(Math.random()*255);
    let b=Math.floor(Math.random()*255);   
    let color=(`rgb(${red},${g},${b})`);
    return color;
 }

