//lect 1
for(let i=1;i<=5;i++){
    console.log(i);
}

 //lect 3
 //print odd
 for (let i=1; i<=15; i++){
    if(i%2!=0){
        console.log(i);
    }
 }

 //lect 4 
 //print even
 for (let i=1; i<=10 ; i++){
    if(i%2==0){
        console.log(i);
    }
 }

 //lect 6
 //5 table
 for (let i=1; i<=10;i++){
    console.log(5*i); 
 }

 //lect 7
 //nested loop
 for(let i=1;i<=3;i++){
    console.log("outer loop ",i)
    for(let j=1; j<=3;j++){
        console.log(j);
    }
 }

 //lect 8
 //while loop
 console.log("while loop")
 let i=1;
 while(i<=5){
    console.log(i);
    i++;
 }

 //lect 9
 //fevrite movie
/*
 let fav="kill";
 let guess=prompt("enter fav movie");
 while(guess!=fav && guess !="quit"){
    console.log("wrong");
    guess=prompt("wrong ! try agin.");
 }
 if(guess==fav){
    console.log("right !");
 }
*/

 //lect 10
 //brak
 console.log("break");
 let n=1;
 while(n<=5){
    if(n==3){
        break;
    }
    console.log(n);
    n++;
 }

 //lect 11
 // loop with arrays
 let fruites=['mango','apple','banana','litchi','orange'];

 for(let i=0;i<fruites.length;i++){
    console.log(i,fruites[i]);
 }

 //lect 12
 let heroes =[['ironman','spiderman','thor'],['superman','wonder woman','flash']];
 for(let i=0;i<heroes.length;i++){
    console.log(`list #${i}`)
    for(let j=0; j<heroes[i].length;j++){
        console.log(heroes[i][j]);
    }
 }

 //lect 13

//for of loop
console.log("   # for of loop")
for(fruit of fruites){
    console.log(fruit)
}

//lect 14 
//for of nested loop
console.log("        for of nested loop");
for (i of heroes){
    console.log("  @new array");
    for(j of i){
        console.log(j);
    }
}