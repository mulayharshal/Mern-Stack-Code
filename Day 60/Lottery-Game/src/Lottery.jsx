import { genTicket , sum} from './helper';
import  './Lottery.css';
import { useState } from "react";
import Ticket from './Ticket';

export default function Lottery({n=3,winningSum=15}){

    let [ticket , setTicket]=useState(genTicket(n));
    let isWinning= sum(ticket)===winningSum;
    let byTicket=()=>{
        setTicket(genTicket(n));
    }
    return(
        <div>
            <h1>Lottery Game...!</h1>
            <Ticket ticket={ticket}/>
            <button onClick={byTicket}>By New Ticket</button>
            <h3>{isWinning && "Congrets you win...!"}</h3>
        </div>
    )
}