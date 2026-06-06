import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

function Todo() {
    const [task, setTask] = useState("");
    const [todos, setTodos] = useState([]);

    const addTask = () => {
        if (!task.trim()) return;

        setTodos(prevTodos => [
            ...prevTodos,
            {
                id: uuidv4(), // better than Date.now()
                text: task,
                completed: false,
            },
        ]);

        setTask("");
    };

    return (
  <div className="todo-container">
    <h2>Todo List</h2>

    <input
      type="text"
      value={task}
      onChange={(e) => setTask(e.target.value)}
      placeholder="Enter a task"
    />

    <button onClick={addTask}>Add</button>

    <ul>
      {todos.map(todo => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  </div>
);
}

export default Todo;