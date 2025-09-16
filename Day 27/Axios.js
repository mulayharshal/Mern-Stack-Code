let url ="https://catfact.ninja/fact";

let btn=document.querySelector("#Cbtn");
let p=document.querySelector("#Cp");


//get the fact
async function getfact() {
    try{
        let res =await axios.get(url);
        // let data =await res.data;
        // console.log(data.fact);
        return res.data.fact
        
    }catch(er){
        console.log("error - ",er);
        return "fact not found";
    }
    
}


//display fact in sreen after click
btn.addEventListener("click", async ()=>{
    let fact= await getfact();
    console.log(fact);
    p.innerText=fact;
})



let url2 ="https://dog.ceo/api/breeds/image/random";

let btn2=document.querySelector("#Dbtn");
let img=document.querySelector("img");

async function getImage(){
   try{
    let imag= await axios.get(url2);
    console.log(imag.data.message);
    return imag.data.message;
   } catch(err){
    console.log("error - ",err)
    return "image are not found";
   }

}

btn2.addEventListener("click", async ()=>{
    let image=await getImage();
    console.log(image);
    img.src=image;    
})