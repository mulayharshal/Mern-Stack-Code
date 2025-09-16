let max=prompt("enter the maximum number ");
let num=Math.floor(Math.random()*max)+1;
let guess=prompt("Guess the number ");
while(true){
    if (guess==num){
        console.log("great work !! you are guess the right...");
        break;
    }else if(guess=="quit"){
        console.log("Oh!!! you are quit the Game.");
        break;
    }else if(num>guess){
        guess=prompt("your guess to small.  please try again");
    }else if(num<guess){
        guess=prompt("your guess to big.  please try again");
    }
}
