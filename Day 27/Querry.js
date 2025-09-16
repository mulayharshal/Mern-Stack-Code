let  url="http://universities.hipolabs.com/search?name=";

let btn=document.querySelector("button");

btn.addEventListener("click",async()=>{
    let country=document.querySelector("input").value;

    let colArr =await getColleges(country);
    show(colArr);
})
function show(colArr){
     let ul=document.querySelector("#list");
     ul.innerText="";
    for(col of colArr){
       
        console.log(col.name);
        let li=document.createElement("li");
        li.innerText=col.name;
        ul.appendChild(li);
    }
}

// let country="nepal";

async function getColleges(country){
    try{
        let res =await axios.get(url+country);
        console.log(res.data);
        return res.data;
    }catch(er){
        console.log("data are not found");
    }
    
} 

