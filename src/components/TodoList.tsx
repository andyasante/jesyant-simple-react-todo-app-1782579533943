import React from 'react';
import { TodoItem } from './TodoItem';

interface TodoListProps {
  todos: Array<{ id: number; text: string; completed: boolean }>;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
}

export const TodoList: React.FC<TodoListProps> = ({ todos, onDelete, onToggle }) => {
  return (
    <ul>
      {todos.map(todo => (
        <TodoItem 
          key={todo.id} 
          todo={todo} 
          onDelete={() => onDelete(todo.id)} 
          onToggle={() => onToggle(todo.id)} 
        />
      ))}
    </ul>
  );
};