let body=document.querySelector("body");
//q1
let input=document.createElement("input");
input.type="text"
body.append(input);

let btn=document.createElement("button");
btn.innerText="Click me";
body.append(btn);

//q2
input.setAttribute("placeholder","username");
btn.setAttribute("id","btn");

//3
let bt1=document.querySelector("#btn");
bt1.style.backgroundColor="blue";
bt1.style.color="white";

//4
let h1=document.createElement("h1");
h1.innerText="DOM practice";
h1.style.textDecoration="undrline";
h1.style.color="purple";
body.append(h1);

//5
let p=document.createElement("p");
p.innerHTML="Apana Colleage <b>Delta</b> Practice";
body.append(p);