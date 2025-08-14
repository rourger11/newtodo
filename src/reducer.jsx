// initial state
export const initialState = [];

//actions
export const addTask = "ADD_TASK"
export const editTask = "EDIT_TASK"
export const deleteTask = "DELETE_TASK"
export const toggleDone = "TOGGLE_DONE"
export const removeAll = "REMOVE_ALL"

//  reducer function
export const reducer = (state = initialState, action) => {
  switch (action.type) {
    // add task
    case addTask:
      return [...state, { id: Math.random(), text: action.payload }];

    //edit task
    case editTask:
      return state.map((task) =>
        task.id === action.payload.id ? { ...task, text: action.payload.text } : task
      );

    //delete task
    case deleteTask:
      return state.filter((task) => task.id !== action.payload);

    // strikethrough
    case toggleDone:
      return state.map((task) =>
        task.id === action.payload ? { ...task, done: !task.done } : task
      );

    //remove all task
    case removeAll:
      return []
    default:
      return state;
  }
};
