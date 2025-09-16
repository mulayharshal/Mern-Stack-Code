import { useState } from "react"

export default  function Form(){
    let [formData,setFormData]=useState({
        fullName:"",
        username:""
    });
    // let [username,setUsername]=useState("");

    // let handleNmaeChange=(event)=>{
    //     console.log(event.target.value);
    //     setFulname(event.target.value);
    // }

    // let handleUsername=(event)=>{
    //     console.log(event.target.value);
    //     setUsername(event.target.value);
    // }

    let handleInputChange=(event)=>{
        let fieldname= event.target.name;
        let newValue =event.target.value;

        setFormData((currData)=>{
            currData[fieldname]=newValue;
            return {...currData};
        });
    };

    let handleSubmit=(event)=>{
        event.preventDefault();
        setFormData({
            fullName:"",
            username:""
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="fullName">Full Name</label>
            <input placeholder="Enter your full name" type="text" value={formData.fullName} name="fullName" id="fullName" onChange={handleInputChange}/>

            <br/><br/>
            <label htmlFor="userName">Username</label>
            <input placeholder="Enter your full name" type="text" value={formData.username} name="username" id="userName" onChange={handleInputChange}/>
            <br/>
            <button>Submit</button>
        </form>
    )
}