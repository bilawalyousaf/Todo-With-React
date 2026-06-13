import react, { useEffect, useState } from "react";
import "./style.scss";
import moment from "moment";
import { FaTrash, FaEdit } from "react-icons/fa";

const App = () => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [todos, setTodos] = useState([])

  useEffect(() => {
    get_todos()
  }, [])

  const get_todos = () => {
    const localTodos = JSON.parse(localStorage.getItem("todos")) || []
    setTodos(localTodos)

  }

  const create_todo = (e) => {
    e.preventDefault()

    if (!title || !description) {
      alert("title and description are required")
      return
    }

    const newTodo = {
      title: title,
      description: description,
      createdAt: new Date().getTime()
    }

  localStorage.setItem("todos", JSON.stringify([newTodo, ...todos]))

    setTodos([newTodo, ...todos])
    setTitle("")
    setDescription("")
    e.target.reset()
  }

  const delete_todo = (time) => {
    const filteredTodos = todos.filter((todo) => {
      return todo.createdAt !== time
    })
    localStorage.setItem("todos",JSON.stringify(filteredTodos))
    setTodos(filteredTodos)
  }

  const edit_todo = (time) => {
  
    const oldTodo = todos.find((todo) => {
      return todo.createdAt === time
    })

   
    const updatedTitle = prompt("Enter updated title", oldTodo.title)
    const updatedDesc = prompt("Enter updated description", oldTodo.description)

    const updatedTodos = todos.map((todo) => {
      return todo.createdAt === time ?
        {
          ...todo,
          title: updatedTitle,
          description: updatedDesc,
          
        }
        : todo
    })

    localStorage.setItem("todos", JSON.stringify(updatedTodos))
    setTodos(updatedTodos)

  }

  return (
    <div className="wrapper">
      <h1>Todo App With React</h1>
      <form onSubmit={create_todo}>

        <input type="text" placeholder="Enter Title"
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea placeholder="Enter text..."
          required
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        <button>Submit</button>
      </form>

      <div className="result">
        {todos.map((singleTodo, index) => {
          return (
            <div key={index} className="post">
              <h2>{singleTodo.title}</h2>
              <p>{singleTodo.description}</p>
              <div className="postFooter">
              <b>{moment(singleTodo.createdAt).fromNow()}</b>
              <div className="buttonContainer">
                <button
              className="iconBtn deleteBtn"
              type="button"
              onClick={() => delete_todo(singleTodo.createdAt)}
            >
              <FaTrash />
            </button>

                  <button
              className="iconBtn editBtn"
              type="button"
              onClick={() => edit_todo(singleTodo.createdAt)}
            >
              <FaEdit />
            </button>
              </div>
            </div>
            </div>
          )
        })}
      </div>

    </div>
  );
};

export default App