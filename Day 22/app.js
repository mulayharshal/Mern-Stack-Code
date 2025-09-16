console.log(document.querySelector("h1").innerText);
document.querySelector("h1").innerText="Harshal";
console.log(document.querySelector("h1").innerText);
console.log(document.querySelectorAll("h3"));


console.log("");
//
let img11=document.querySelector('img');
console.log(img11.getAttribute('id'));
img11.setAttribute('id','ramimg');
console.log(img11.getAttribute('id'));

img11.style.borderRadius="30px";

let bt1=document.querySelector('#login');

bt1.style.height="50px";
bt1.style.width="100px";
bt1.style.marginBottom="10px";
bt1.style.borderRadius='5px';
bt1.style.backgroundColor="lawngreen";
bt1.style.color="white";

//12

let heading =document.querySelector('h1');
console.log(heading.classList); 
heading.classList.add("green");
heading.classList.add("underline");
heading.classList.remove("green");
console.log(heading.classList);
heading.classList.toggle("yellow");
heading.classList.toggle("yellow");

let box= document.querySelector(".link");
box.classList.add("yellowBK");

//13
//navegation
console.log(box.parentElement); 
console.log(box.children); 
console.log(box.childElementCount); 
let ul=document.querySelector("ul");
console.log(ul.childElementCount); 
console.log(ul.children); 
console.log(ul.children[1]); 

console.log(box.previousElementSibling); 
console.log(bt1.previousElementSibling); 
bt1.previousElementSibling.style.color="blue";


//14
//add element on page

//document.createElement('p');
let newP=document.createElement('p');
newP.innerText="hi i am new para that is add on first on page.";
let body =document.querySelector('body'); 
box.appendChild(newP) ;

let Nbtn=document.createElement("button");
Nbtn.innerText=" Click Me ! ";
//body.appendChild(Nbtn);

newP.append(Nbtn) ;
newP.append(" do not click");
box.prepend(newP);

let Abt=document.createElement("button");
Abt.innerText="New BT";
box.insertAdjacentElement('afterend',Abt);

//15
//remove element
let rem=document.createElement("button");
rem.innerText=" Remove ! ";
body.append(rem); 
body.removeChild(rem);