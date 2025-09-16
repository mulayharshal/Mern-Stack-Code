import { useState } from "react";

export default function LudoBoard(){
    let [moves, setMoves]=useState({blue:0,red:0,yellow:0,green:0});
    let [arr, setArr]=useState(["no moves"]);

    function updateBlue(){
        // console.log(moves);
        // setMoves((prevMoves)=>{
        //     return{...prevMoves , blue: moves.blue+1};
        // });

        // arr.push("blue moves");
        // setArr(arr);
        setArr((prevArr)=>{ 
            return[...prevArr,"blue moves"];
        });
        console.log(arr);
    }
    function updateYellow(){
        console.log(moves);
        setMoves((prevMoves)=>{
            return{...prevMoves , yellow: moves.yellow+1};
        });
    }
    function updateRed(){
        console.log(moves);
        setMoves((prevMoves)=>{
            return{...prevMoves , red: moves.red+1};
        });
    }
    function updateGreen(){
        console.log(moves);
        setMoves((prevMoves)=>{
            return{...prevMoves , green: moves.green+1};
        });
    }

    return(
        <div>
            <p>Game Begines!</p>
            <p>{arr}</p>
            <div className="board">
                <p>Blue moves= {moves.blue}</p>
                <button onClick={updateBlue} style={{backgroundColor:"blue"}}>+1</button>
                <p>Yellow moves= {moves.yellow}</p>
                <button  onClick={updateYellow}  style={{backgroundColor:"yellow"}}>+1</button>
                <p>green moves= {moves.green}</p>
                <button  onClick={updateGreen} style={{backgroundColor:"green"}}>+1</button>
                <p>red moves={moves.red} </p>
                <button  onClick={updateRed} style={{backgroundColor:"red"}}>+1</button>
            </div>
        </div>
       
        
    )
}