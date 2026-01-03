import React from 'react'

function InputContainer({inputValue,writeTodo,addTodo}) {
    
  return (
    <div>
       <div className='input-container'>
        <input type="text" placeholder='Enter a task' value={inputValue} onChange={writeTodo}/>
        <button onClick={addTodo}>+</button>
      </div>
    </div>
  )
}

export default InputContainer
