let  url="http://universities.hipolabs.com/search?name=";

let btn=document.querySelector("button");


btn.addEventListener("click",async()=>{
    let states=document.querySelector("input").value;
    console.log(states);
    
    let colArr =await getColleges("india");
    console.log(colArr);
    show(colArr,states);
})


function show(colArr,states){
    let ul=document.querySelector("#list");
    ul.innerText="";
    // for(col of colArr){
        
        colArr.forEach(uni => {
            // console.log(uni['state-province']); // Using bracket notation to access 'state-province'
            if(uni['state-province']==states){
                // console.log(states);
                console.log(uni['name']);
                let li=document.createElement("li");
                li.innerText=uni['name'];
                ul.appendChild(li);
            }
        });
    // }
}

// let country="nepal";

async function getColleges(country){
    try{
        let res =await axios.get(url+country);
        // console.log(res.data);
        return res.data;
    }catch(er){
        console.log("data are not found");
    }
    
} 
