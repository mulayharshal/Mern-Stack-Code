let btns =document.querySelectorAll("button");
console.dir(btns);

// btn.onclick=function(){
//     alert("Button clicked");
// }; 
 
function sayhello(){
    alert("Hello");
};
function sayname(){
    alert("Harshal");
};
// btn.onclick=sayhello; 

for (bt of btns ){
    // bt.onclick = sayhello;
    // bt.onmouseenter=function(){
    //     console.log("you enter a button");
    // }

    // bt.addEventListener("click", sayhello);
    // bt.addEventListener("click", sayname);
    bt.addEventListener("dblclick", function(){
        console.log("you double clicked me ");
    });
};

let newb =document.querySelector("#new");
newb.addEventListener("click",function(){
    console.log(this.innerText);
})