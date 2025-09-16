// function savetoDb(data,success, failure){
//     let internetSpeed= Math.floor(Math.random()*10)+1;
//     if(internetSpeed>4){
//         success();
//     }else{
//         failure();
//     }
// }

// savetoDb("Harshal",
//     ()=>{ 
//         console.log(" success : Your data are saved ");
//         savetoDb("Mulay",
//             ()=>{
//                 console.log(" success2 : Your data are saved ");
//                 savetoDb("HM", 
//                     ()=>{
//                         console.log(" success3 : Your data are saved ");
//                     },
//                     ()=>{
//                         console.log ("failure3 : weak connection. data not saved");
//                     }
//                 )
//             },
//             ()=>{
//                 console.log ("failure2 : weak connection. data not saved");
//             }
//         )
//     },
//     ()=>{
//         console.log ("failure : weak connection. data not saved");
//     });


function savetoDb(data){
    return new Promise((resolve,reject) => {
        let internetSpeed= Math.floor(Math.random()*10)+1;
        if (internetSpeed>4){
            resolve("success : data are saved");
        }else{
            reject("failure : week internet speed");
        }
    });
}
savetoDb("harshal");