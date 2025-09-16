let input=document.querySelector("input");
let button=document.querySelector("button");
let ul=document.querySelector("ol");
 


button.addEventListener("click",function(event){
    console.log(input.value);
    
    if(input.value!=""){
        let task=document.createElement("li");
        task.innerText=input.value;

        let del=document.createElement("button");
        del.innerText="delete";
        del.classList.add("delete");
        task.appendChild(del);

        task.appendChild;
        ul.appendChild(task);
        input.value="";
    };
    

    
}); 

ul.addEventListener("click",function(event){

    if(event.target.innerText=="delete"){
        let li =event.target.parentElement ;
        li.remove();
        console.log("task deleted");
    };

});

/*
let dels=document.querySelectorAll(".delete");
for(del of dels){
    del.addEventListener("click", function(){
        let para=this.parentElement;
        para.remove();
        console.log(para);
    });
};
*/