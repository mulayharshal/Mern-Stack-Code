let body=document.querySelector("body");
//1
let p=document.createElement("p");
p.innerText="Hey I'am red! ";
p.style.color='red';
body.append(p);

//2
let h3=document.createElement("h3");
h3.innerText="I'am a blue h3!";
h3.style.color='blue';
body.append(h3);

//3
let div=document.createElement("div");
div.style.backgroundColor="pink";
div.style.borderColor="black";
div.style.borderWidth="3px";
div.style.borderStyle="solid";
div.style.borderRadius="5px"
body.append(div);

let divh1=document.createElement("h1");
divh1.innerText=" I'am in a div";
divh1.style.marginLeft="15px";
div.append(divh1);

let divp=document.createElement("p");
divp.innerText=" ME TOO!";
divp.style.marginLeft="15px";
div.append(divp);