import react, { use, useState } from "react";
import "./style.scss";
import { LuBotOff } from "react-icons/lu";

const App = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);

  const create_todo = (e) => {
    e.preventDefault();

    if (!title || !description) {
      alert("please fill both fields");
      return;
    }

    const newTodo = {
      title: title,
      description: description,
      CreatedAt: new Date().getTime(),
    };
    setTodos([newTodo, ...todos]);
  };

  return (
    <div className="wrapper">
      <form onSubmit={create_todo}>
        <input
          type="text"
          id="title"
          placeholder="Enter Your Title"
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          id="desc"
          placeholder="Enter Your Description"
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
        <button>Submit</button>
      </form>


  <div className="result">
  {todos.map ((singleTodo) => {
    return (
      <div>
        <h2>{singleTodo.title}</h2>
        <h2>{singleTodo.description}</h2>
      </div>
    )
  })}
</div> 


    </div>
  );
}
export default App;
