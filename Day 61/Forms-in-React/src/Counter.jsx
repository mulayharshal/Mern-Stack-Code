import { useState , useEffect} from "react"

export default function Counter(){
    let [countx,setCountx]=useState(0);
    let [county,setCounty]=useState(0);

    let incCountx=()=>{
        setCountx(currCunt => currCunt+1);
    }

    let incCounty=()=>{
        setCounty(currCunt => currCunt+1);
    }
    
    useEffect(function printSomting(){
        console.log("this is side-effect");
    },[countx]); 

    return (
        <div>
            <h3>Count = {countx} </h3>
            <button onClick={incCountx}>+1</button>

            <h3>Count = {county} </h3>
            <button onClick={incCounty}>+1</button>
        </div>
    )
}