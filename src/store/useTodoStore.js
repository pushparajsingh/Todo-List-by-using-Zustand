// store/useTodoStore.js
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useTodoStore = create(
  persist(
    (set) => ({
      todos: [],
      addTodo: (title) =>
        set((state) => ({
          todos: [...state.todos, { id: Date.now(), title, completed: false }],
        })),
      deleteTodo: (id) =>
        set((state) => ({
          todos: state.todos.filter((i) => i.id != id),
        })),
      toggleTodo: (id) =>
        set((state) => ({
          todos: state.todos.map((item) => {
            if (item.id == id) {
              return { ...item, completed: !item.completed };
            }
            return item;
          }),
        })),
      updateTodo: (title, id) =>
        set((state) => ({
          todos: state.todos.map((item) => {
            if (item.id == id) {
              return { ...item, title };
            }
            return item;
          }),
        })),
    }),
    {
      name: "todo-storage", // key in localStorage
    }
  )
);
