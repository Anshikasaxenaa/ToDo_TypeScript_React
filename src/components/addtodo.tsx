import React, { useState, type FormEvent } from 'react'
import { useTodos } from '../store/todo';

const AddToDo = () => {
    const[todo, setTodo] = useState("");
    const {handleAddToDo} = useTodos();

    const handleFormSubmit =(e:React.SubmitEvent<HTMLFormElement>) =>{
        e.preventDefault();
        handleAddToDo(todo);
        setTodo("");
    }


  return (
    <form onSubmit={handleFormSubmit}>
        <input type="text"  value={todo}  onChange={(e) => setTodo(e.target.value)} />

        <button type='submit'>Add</button>
    </form>
  )
}

export default AddToDo
