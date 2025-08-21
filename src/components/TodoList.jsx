import React, { useState } from 'react'

export default function TodoList() {
  const [input, setInput] = useState("")
  const [todolist, setTodoList] = useState([])


  //New states for editing or updating todos

  const [editingId, setEditingId] = useState(null)
  const [editingText, setEditingText] = useState("")


  // storing item in object form with id and bolean 
  const addTodoItem = () => {
    if (input.trim() === "") return
    const item = {
      id: todolist.length + 1,
      text: input.trim(),
      completed: false,
    }

    // adding value to todolist 

    setTodoList(prev => [...prev, item])

    // clearing input after adding items 
    setInput("");
  }

  const toggleCompleted = (id) => {

    setTodoList(
      todolist.map(t => {
        if (t.id === id) {
          return {
            ...t,
            completed: !t.completed
          }
        } else {
          return t;
        }
      }))
  }

  const deleteTodo = (id) => {
    setTodoList(
      todolist.filter(
        (t) => (t.id !== id)
      )
    )
  }

  // start editing a todo
  const startEditing = (id, text) => {
    setEditingId(id)
    setEditingText(text)
  }


  // save edit todo

  const saveEdit = (id) => {
    setTodoList(
      todolist.map(t => t.id === id ? { ...t, text: editingText } : t)
    )

    setEditingId(null)
    setEditingText("")
  }




  return (
    <div>
      <input type="text" placeholder='Enter todo'
        value={input} onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addTodoItem()}
      />
      <button onClick={() => addTodoItem()}>Add</button>

      <ul>
        {todolist.map(t => (
          <li key={t.id}>
            <input type="checkbox" checked={t.completed} onChange={() => toggleCompleted(t.id)} />

            {/* editing */}

            {editingId === t.id ? (
              <>
                <input type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)} />

                <button onClick={() => saveEdit(t.id)}>Save</button>
                <button onClick={() => setEditingId(null)}>Cancel</button>
              </>

            ) : (
              <>

                <span className={t.completed ? 'strike' : ''}>{t.text}</span>
                <button onClick={() => startEditing(t.id, t.text)}>Edit</button>
              </>
            )}
            <button onClick={() => deleteTodo(t.id)}>Delete</button>
          </li>))}

      </ul>

    </div>
  )
}
