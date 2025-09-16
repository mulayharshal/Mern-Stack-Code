let tod=[];
let mre=prompt("eneter your reuest");
console.log(mre);

while(true){
    if (mre=='quit'){
        console.log("you are quit the app");
        break;
    }
    if(mre=='list'){
        console.log("--------------------------");
        for(let i=0;i<tod.length;i++){
            console.log(i-1, tod[i]);
        
        }
        console.log("--------------------------");
    }else if(mre=='add'){
        let task=prompt("enter task ");
        tod.push(task);
        console.log("task added");
    }else if(mre=='delete'){
        let index=prompt("enter index of task you want to delete");
        tod.splice(index,1);
        console.log(tod[index] ," are deteted from your tasks ");
    }else{
        console.log("you have entered wrong command"); 
    }
    mre=prompt("eneter your reuest any other");
} 