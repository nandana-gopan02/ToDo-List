import React from 'react'
import Todo from './Todo'

function ToDoContainer({todos,delTodo,toggleTodo}) {
  return (
    
    <div className="container">
        {todos.map((todo,index)=>{
            return(
                <Todo
                 key={index}
                 todo={todo} 
                 index={index} 
                 delTodo={delTodo}
                 toggleTodo={toggleTodo}/>
            )
        })}
    </div>
    
  )
}

export default ToDoContainer
