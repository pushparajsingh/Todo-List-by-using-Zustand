import { useState } from "react";
import "./App.css";
import { useTodoStore } from "./store/useTodoStore";

function App() {
  const [title, setTitle] = useState("");
  const { todos, addTodo, deleteTodo, toggleTodo, updateTodo } = useTodoStore();
  const [editToggle, setEditToggle] = useState(null);
  let count = 1;

  const handleTodoTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const addTodoItem = () => {
    addTodo(title);
    setTitle("");
  };

  const deleteTodoItem = (id) => {
    deleteTodo(id);
  };

  const toggleTodoItem = (id) => {
    toggleTodo(id);
  };

  const editTodoItem = (title, id) => {
    setEditToggle(id);
    setTitle(title);
  };

  const updateTodoItem = () =>{
    updateTodo(title, editToggle);
    setTitle("");
    setEditToggle(null);
  }

  return (
    <div>
      <h1>Todo List</h1>
      <input type="text" value={title} onChange={handleTodoTitleChange} />
      &nbsp; &nbsp;
      <button
        onClick={() =>
          editToggle ? updateTodoItem() : addTodoItem()
        }
      >
        {editToggle ? "Edit Todo" : "Add Todo"}
      </button>
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Title</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {todos.map((item) => (
            <tr key={item.id}>
              <td>{count++}</td>
              <td>{item.title}</td>
              <td>
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleTodoItem(item.id)}
                />
              </td>
              <td>
                <button onClick={() => editTodoItem(item.title, item.id)}>
                  Edit
                </button> &nbsp;
                <button onClick={() => deleteTodoItem(item.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
