import React, { useState } from 'react'

export default function TodoList() {
  const [input, setInput] = useState("")

  const [todolist , setTodoList]= useState([])

  // storing item in object form with id and bolean 
const addTodoItem = ()=>{
  const item = {
    id: 0,
    text: input,
    completed: true,
  }

  // adding value to todolist 

  setTodoList(prev => [...prev,item ])

  // clearing input after adding items 
  setInput("");
}

  
  
  return (
    <div>
        <input type="text" placeholder='Enter todo'
        value={input} onChange={ (e)=> setInput(e.target.value)}  />
        <button onClick={  ()=> addTodoItem()}>Add</button>

        <ul>
          {todolist.map( t => <li key={t.id}>
            <input type="checkbox"  checked={t.completed} />
            <span className='strike'>{t.text}</span>
            <button>Delete</button>
          </li>)}

        </ul>

    </div>
  )
}
