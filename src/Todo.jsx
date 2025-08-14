import { useState, useReducer } from "react";
import { initialState, reducer,addTask, editTask, deleteTask, toggleDone, removeAll, } from "./reducer";
import "./todoStyle.css";
export const Todo = () => {
  const [tasks, dispatch] = useReducer(reducer, initialState);
  const [taskText, setTaskText] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  // add new task
  const handleAddTask = () => {
    if (taskText.trim() === ""){
      return alert("Please Enter a Task")
    }; 
      if (tasks.some(task => task.text.toLowerCase() === taskText.trim() && taskText.toLowerCase())) {
        setTaskText("");
          return alert("Task Already Exist!!!")
        }
    dispatch({ type: addTask, payload: taskText });
    setTaskText("");
  };

  //handle edit task
  const handleEditTask = (task) => {
    setEditingTask(task);
    setTaskText(task.text);
  };

  //handle update task
  const handleUpdateTask = () => {
    if (taskText.trim() === "") return;
    dispatch({
      type: editTask,
      payload: { id: editingTask.id, text: taskText },
    });
    setTaskText("");
    setEditingTask(null);
  };

  //handle delete task
  const handleDelete = (id) => {
    dispatch({ type: deleteTask, payload: id });
    setTaskText("");
    setEditingTask(null);

  };

  //handle done task strikethrough
  const handleDoneTask = (id) => {
    dispatch({ type: toggleDone, payload: id });
  };

  //handle remove all task
  const handleRemoveTask=()=>{
    dispatch({type:removeAll})
  }
  return (
    <>
      <div className="container mt-5" style={{ maxWidth: "600px" }}>
        <div className="card shadow-lg p-5">
          <h2 className="text-center mb-4">To-Do List</h2>
          <div className="input-group mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Enter a task..."
              value={taskText}
              onChange={(e) => setTaskText(e.target.value)}
            />
            <button
              className="btn btn-primary "
              onClick={editingTask ? handleUpdateTask : handleAddTask}
            >
              {editingTask ? "update" : "Add"}
            </button>
          </div>
          <ul className="list-group">
            {tasks?.map((item) => (
              <li
                key={item.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <span
                  style={{
                    textDecoration: item.done ? "line-through" : "none",
                  }}
                >
                {item.text}
                </span>
                <div>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleEditTask(item)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm me-2"
                  onClick={() => handleDelete(item?.id)}
                >
                  Delete
                </button>
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => handleDoneTask(item.id)}
                >
                  {item.done ? "Undo" : "Done"}
                </button>
                </div>
              </li>
            ))}
          </ul>
         {tasks?.length?<button
            className="btn btn-danger btn-sm mt-2"
            onClick={handleRemoveTask}
          >
             Remove All
          </button>:null}
        </div>
      </div>
    </>
  );
};
