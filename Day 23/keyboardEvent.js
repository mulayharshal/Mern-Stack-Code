let btn=document.querySelector("button");
let input=document.querySelector("input");

// btn.addEventListener("click",function(event){
//     console.log(event);
//     console.log("button clicked");
// });

// input.addEventListener("keydown", function(){
//     console.log("key are preess");
// });

input.addEventListener("keyup", function(event){
    console.log(event.code);
    if(event.code=="ArrowUp"){
        console.log("moved to forword");
    }else  if(event.code=="ArrowDown"){
        console.log("moved to backword");
    }else  if(event.code=="ArrowLeft"){
        console.log("moved to Left side");
    } else if(event.code=="ArrowRight"){
        console.log("moved to Right side");
    }else  if(event.code=="KeyE"){
        console.log("you are exit");
    }
});