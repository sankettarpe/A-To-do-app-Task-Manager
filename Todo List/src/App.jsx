import { useState, useEffect } from 'react'
import './App.css'
import { Navbar } from './components/Navbar'
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { RiCalendarTodoFill } from "react-icons/ri";
import { v4 as uuidv4 } from 'uuid';


function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showfinished, setshowfinished] = useState(true)

  useEffect(() => {
    let todostring = localStorage.getItem("todos")
    if (todostring) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])


  const saveToLS = (param) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const toggleFinish = (e) => {
    setshowfinished(!showfinished)
  }

  const handleDelete = (e, id) => {
    console.log(`${id}`)
    let newTodos = todos.filter(item => {
      return item.id != id;
    })
    setTodos(newTodos);
    console.log(newTodos, todos)
    saveToLS()
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
    saveToLS()
  }

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    saveToLS()
  }

  const handleEdit = (e, id) => {
    let item = todos.filter(item => item.id == id)
    setTodo(item[0].todo)
    let newTodos = todos.filter(item => {
      return item.id != id;
    })
    setTodos(newTodos);
    saveToLS()
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    console.log(`${id}`)
    let index = todos.findIndex(item => {
      return item.id === id
    })
    console.log(index)
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos);
    console.log(newTodos, todos)
  }


  return (
    <>
      <Navbar />
      <div className=" lg:container bg-purple-300 rounded-2xl mx-auto p-5 my-5 lg:w-1/2">
        <div className='addtodo'>
          <h1 className='font-bold text-2xl text-center underline'>iTask - Manage your todos at one place </h1>
          <div className="addTodoCal flex mx-5 gap-3">
            <div className='text-xl py-8 '><RiCalendarTodoFill /></div>
            <h1 className='text-xl py-6  font-bold'>Add a Todo</h1> 
          </div>
          <div className='flex gap-1 md:gap-5'>
            <input onChange={handleChange} value={todo} type="text" className='bg-white md:w-full rounded-2xl px-3 py-2' />
            <button onClick={handleAdd} disabled={todo.length < 3} className='bg-purple-600 px-3 py-1 rounded-md mx-10 font-bold cursor-pointer'>Save</button>
          </div>
        </div>
        <input onChange={toggleFinish} type="checkbox" checked={showfinished} className='my-3' /> Show Finished
        <h1 className='text-xl py-5 px-10 font-bold'>Your Todos</h1>
        <div className="todos">
          {todos.length === 0 && <div className='font-bold mx-6 '>No Todos to display</div>}
          {todos.map(item => {
            return (showfinished || !item.isCompleted) && <div key={item.id} className="todo flex md:w-3/4 justify-between my-3 ">
              <div className='flex gap-5'>
                <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} />
                <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
              </div>
              <div className="buttons flex gap-5 h-full">
                <div onClick={(e) => handleEdit(e, item.id)} className="button bg-purple-600 px-3 py-1 my-3 rounded-md  font-bold cursor-pointer"><FaEdit /></div>
                <div onClick={(e) => { handleDelete(e, item.id) }} className="button bg-purple-600 px-3 py-1 my-3 rounded-md  font-bold cursor-pointer"><MdDelete />
                </div>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
