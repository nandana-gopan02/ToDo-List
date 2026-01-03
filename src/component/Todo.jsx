import React from 'react'

function Todo({todo,index,delTodo,toggleTodo}) {
  return (
    <div>
      <div className="todo">
          <p style={{textDecoration : todo.completed ? "line-through" :"none"}}>{todo.text}</p>
          <div className='action'>
            <input type="checkbox" checked={todo.completed} onChange={()=>toggleTodo(index)} />
            <button onClick={()=>delTodo(index)}>Delete</button>
          </div>
          
        </div>
    </div>
  )
}

export default Todo
