import { configureStore } from '@reduxjs/toolkit';
import todosSliceReducer from "./redusers/todoSlice";

export const store = configureStore({
  reducer: {
    todos: todosSliceReducer
  }
});