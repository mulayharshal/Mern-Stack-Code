function savetoDb(data){
    return new Promise ((resolve, reject) =>{
        let internetSpeed=Math.floor(Math.random()*10)+1;
        if(internetSpeed>4){
            resolve("sucess : data was saved");
        }else{
            reject("failure : weak connection")
        }
    });
}

let requst= savetoDb("Harshal");
requst.then((result)=>{
    console.log("data1 saved ");
    console.log(result);
    return savetoDb("Mulay");
})
.then((result)=>{
    console.log("data2 saved");
    console.log(result);
    return savetoDb("HM");
})
.then((result)=>{
    console.log("data3 saved");
    console.log(result);
})
.catch((error)=>{
    console.log("promise was rejected");
    console.log(error);
});