import { useState } from "react";
export default function Counter(){
let [count, setCount] =useState(0);  //intilizaion

// console.log("Componenet  render");
    
    function incount(){
        setCount(count+1)
        console.log(count);
    }

    return(
        <div>
            <h3>Count ={count}</h3>
            <button onClick={incount} >Increse Count</button>
        </div>
    )
}