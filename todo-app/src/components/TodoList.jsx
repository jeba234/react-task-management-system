// components/TodoList.jsx
import React from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, toggleTodoCompletion, deleteTodo, startEdit, editId }) => {
  return (
    <div className="space-y-4">
      {todos.length === 0 ? (
        <p className="text-center text-gray-500 text-xl py-12 animate-pulse">
          {editId ? 'Editing your task...' : 'You\'re all set! Ready for a new challenge?'}
        </p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggleTodoCompletion={toggleTodoCompletion}
            deleteTodo={deleteTodo}
            startEdit={startEdit}
            isEditing={editId === todo.id}
          />
        ))
      )}
    </div>
  );
};

export default TodoList;