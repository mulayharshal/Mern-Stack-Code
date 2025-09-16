//q2
let btn=document.createElement("button");
let body =document.querySelector("body");

btn.innerText="click me !";
body.prepend(btn);

btn.addEventListener("click",function(){
    btn.style.backgroundColor="green";
});

//Q3
let input=document.querySelector("input");
let h2=document.querySelector("h2");

input.addEventListener("input",function(){
    const filteredValue = input.value.replace(/[^a-zA-Z\s]/g, '');
    input.value=filteredValue;
    h2.innerText=filteredValue;
});

console.dir(h2);
