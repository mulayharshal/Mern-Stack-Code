import { useState } from "react"

export default function CommentForm(){
    let [formData,setFormData]=useState({
        username:"",
        remarks:"",
        rating:5
    });

    let handleInputChange=(event)=>{
        setFormData((currenData)=>{
            return {...currenData,[event.target.name]:[event.target.value]}
        })
    }
    let handleSubmit=(event)=>{
        console.log(formData);
        event.preventDefault();
        setFormData({
            username:"",
            remarks:"",
            rating:5
        })
    }


    return(
        <div>
            <h4>Give a Comment..!</h4>
            <form onSubmit={handleSubmit}>
                <label htmlFor="username">Username</label>
                <input type="text" id="username" name="username" placeholder="username" value={formData.username} onChange={handleInputChange} />
                <br/> <br/>

                <label htmlFor="remarks" >Remarks</label>
                <textarea  id="remarks" name="remarks" value={formData.remarks} placeholder="remaks" onChange={handleInputChange}></textarea>
                <br/> <br/>

                <label htmlFor="rating">Rating</label>
                <input id="rating" name="rating" type="number" placeholder="rating" min={1}  max={5} value={formData.rating} onChange={handleInputChange}/>
                <br/> <br/> <br/>

                <button>Add Comment</button>
            </form>
        </div>
    )
};