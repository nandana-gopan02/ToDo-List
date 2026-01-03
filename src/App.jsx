import { useEffect, useState } from 'react'
import './App.css'
import InputContainer from './component/InputContainer'
import ToDoContainer from './component/ToDoContainer'
function App() {
 
  const [inputValue,setInputValue]= useState('')
   
  //to store the list in an array
  const [todos,setTodos] = useState(()=>{
    const savedTodos=localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });  

function writeTodo(e){
    setInputValue(e.target.value);
}
function addTodo(){
  if(inputValue!=''){
    setTodos((previousTodo)=>[...previousTodo,{text:inputValue,completed:false}]);
    setInputValue('')
  }
}
// console.log(todos)

//delete the todo
function delTodo(todoIndex){
  setTodos((previousTodo)=> previousTodo.filter((previousTodo,previousTodoIndex)=>
  {
    return previousTodoIndex != todoIndex;
  })
);
}
// completed: !todo.completed   =>  true becomes false and false become true
function toggleTodo(index) {
  setTodos(prevTodos =>
    prevTodos.map((todo, i) =>
      i === index ? { ...todo, completed: !todo.completed } : todo
    )
  );
}

useEffect(()=>{
  localStorage.setItem("todos",JSON.stringify(todos));
},[todos]);



  return (
    <main>
     <h1>TO DO LIST</h1>
     <InputContainer inputValue={inputValue} writeTodo={writeTodo} addTodo={addTodo}/>
     <ToDoContainer todos={todos} delTodo={delTodo} toggleTodo={toggleTodo}/>  
    
    </main>
  )
}

export default App
