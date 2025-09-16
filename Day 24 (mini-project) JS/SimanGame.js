let gameSeq=[];
let userSeq=[];

let btns=["one","two","three","four"];

let started=false;
let level =0;
let highScore=0;

let h2=document.querySelector("h2");
let h3=document.querySelector("h3");
document.addEventListener("keypress", function(){
    if(started==false){
        console.log("start");
        started=true;

        levelup();
    };
}); 

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash");
    }, 250);
};

function levelup(){
    userSeq=[];
    level++;
    h2.innerText=(`level ${level}`);

    //random btn flash
    let randIdx= Math.floor(Math.random()*4);
    let ranColor=btns[randIdx];
    let ranbtn=document.querySelector(`.${ranColor}`);
    // console.log(randIdx);
    // console.log(ranColor);
    // console.log(ranbtn);
    gameSeq.push(ranColor);
    console.log(gameSeq);
    btnFlash(ranbtn);

};

function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(() => {
        btn.classList.remove("userFlash");
    }, 250);
};


function btnPress(){
   let btn =this;
   userFlash(btn);
  
   let userColor=btn.getAttribute("id");
//    console.log(userColor);
   userSeq.push(userColor);

    checkAns(userSeq.length-1);
};

function checkAns(indx){
    // console.log("curr level :",level);
    
    let Lindx=level-1;

    if(userSeq[indx]==gameSeq[indx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelup,750);
             
        }     
    }else{
    h2.innerHTML=`Game over ! Your  score was <b>${level}</b>. <br/> press any key to start.`;

    document.querySelector('body').style.backgroundColor="red";
    setTimeout(function(){
         document.querySelector('body').style.backgroundColor="white";
    },150);

     //high score 
        let sco=level;
        if(highScore<level){
            highScore=level;
            h3.innerText=`Your High Score is ${highScore}`;
        }

    reset();

   
    }
    
    
};

let allbtns=document.querySelectorAll(".bbox");
for (btn of allbtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}