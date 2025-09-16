let url="https://catfact.ninja/fact";

// fetch(url)
// .then((res)=>{
//     console.log(res);
//     res.json().then((data)=>{
//         console.log(data);
//     }); 
// } )
// .catch((err) =>{
//     console.log("ERROR - ",err);
// })


//
let h2=document.querySelector("h2");
async function getFacts() {
    try{
        let res =await fetch(url);
        let data= await res.json();
        let fact= await data.fact
        h2.textContent=fact;
        console.log(data.fact); 
    }catch(e){
        console.log("error - ",e)
    }
     
}
getFacts();

let url2="https://dog.ceo/api/breeds/image/random";

let imag=document.querySelector("img");
async function getImg() {
    try{
        let res =await fetch(url2);
        let data= await res.json();
        let imgs= await data.message;
        imag.src=imgs
        console.log(data)
         
    }catch(e){
        console.log("error - ",e)
    }  
}
getImg();