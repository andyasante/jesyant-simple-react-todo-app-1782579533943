import { useState } from 'react';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [nextId, setNextId] = useState<number>(0);

  const addTodo = (todo: string) => {
    setTodos([...todos, { id: nextId, text: todo, completed: false }]);
    setNextId(nextId + 1);
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id: number): void => {
    setTodos(todos.map(todo => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
  };

  const filterTodos = (status: string) => {
    if (status === 'completed') {
      return todos.filter(todo => todo.completed);
    } else if (status === 'active') {
      return todos.filter(todo => !todo.completed);
    }
    return todos;
  };

  return {
    todos,
    addTodo,
    deleteTodo,
    toggleTodo,
    filterTodos,
  };
};