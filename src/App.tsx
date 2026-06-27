import React from 'react'
import { TodoList } from './components/TodoList'
import { useTodos } from './hooks/useTodos'

export const App = () => {
  const { todos, addTodo, deleteTodo, toggleTodo } = useTodos()

  const handleAddTodo = () => {
    const todo = prompt('Enter todo:') || ''
    if (todo.trim()) {
      addTodo(todo)
    } else {
      alert('Todo cannot be empty')
    }
  }

  return (
    <div>
      <h1>Todo App</h1>
      <TodoList todos={todos} onDelete={deleteTodo} onToggle={toggleTodo} />
      <button onClick={handleAddTodo}>Add Todo</button>
    </div>
  )
}