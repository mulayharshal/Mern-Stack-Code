import { useState } from "react";
import { v4 as uuidv4} from "uuid";

export default function TodoList(){

    let [todo, setTodo]=useState([{task:"sample Task",id:uuidv4(),isDone:false}]);
    let [newTodo, setNewTodo]=useState("");

    let addNewTask=()=>{
       setTodo((pervTodo)=>{
        return[...pervTodo,{task: newTodo,id:uuidv4(),isDone:false}]
       });
       setNewTodo("");
    };

    let updateTodoValue=(event)=>{
        setNewTodo(event.target.value);
    };

    let deleteTodo=(id)=>{
        setTodo(todo.filter((todo)=>todo.id!=id));
    };


    let upperCase= ()=>{
        setTodo(todo.map((todo)=>{
            return {...todo,task:todo.task.toUpperCase()};
            }));

    }

    let upperCaseOne=(id)=>{
        setTodo((prevTask)=>
            prevTask.map((todo)=>{
            if(todo.id===id){
            return {...todo,task:todo.task.toUpperCase()};

            }else{
                return todo;
            }
            })
        );

    }
    let markAsDonde=(id)=>{
        setTodo((prevTask)=>
            prevTask.map((todo)=>{
            if(todo.id===id){
                // console.log(...todo,isDone)
            return {...todo,isDone:true};

            }else{
                return todo;
            }
            })
        );

    }



    return (
        <div>
            <input placeholder="add atask" value={newTodo} onChange={updateTodoValue}></input>
            <br></br>
            <button onClick={addNewTask}>Add Task</button>
            <br></br>
            <br></br>
            <br></br>

            <hr></hr>
            <h3>Tasks Todo</h3>
            <ul>
                {
                todo.map((todo)=>(
                <li key={todo.id}>
                   {  (todo.isDone==true)?
                        <span><del>{todo.task}</del></span>
                        :
                        <span>{todo.task}</span> 
                   }
                   
                   
                   &nbsp; &nbsp; &nbsp;
                   <button onClick={()=>deleteTodo(todo.id)}>Delete</button>
                   &nbsp; &nbsp; &nbsp;
                   <button onClick={()=>upperCaseOne(todo.id)}>upper Case</button>
                   &nbsp; &nbsp; &nbsp;
                   <button onClick={()=>markAsDonde(todo.id)}>mark as Done</button>
                </li>
                ))
                }
            </ul>
            <br></br>
            <button onClick={upperCase}>Upper Case All </button>
        </div>
    )
}