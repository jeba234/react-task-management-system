// components/TodoItem.jsx
import React from 'react';

const TodoItem = ({ todo, toggleTodoCompletion, deleteTodo, startEdit, isEditing }) => {
  return (
    <div
      className={`flex items-center justify-between p-5 rounded-2xl shadow-md transition-all duration-300 ease-in-out transform hover:scale-[1.02] cursor-pointer
        ${todo.isCompleted
          ? 'bg-gradient-to-r from-green-100 to-green-200 border-l-8 border-green-500 opacity-80'
          : 'bg-white border-l-8 border-purple-400 hover:shadow-lg'
        } ${isEditing ? 'ring-2 ring-purple-500 ring-opacity-50' : ''}`}
    >
      {/* To-do text and checkbox for completion */}
      <div className="flex items-center gap-4 flex-grow">
        <input
          type="checkbox"
          checked={todo.isCompleted}
          onChange={() => toggleTodoCompletion(todo.id)}
          className="form-checkbox h-7 w-7 text-purple-600 rounded-full border-2 border-gray-300 focus:ring-purple-500 focus:ring-2 cursor-pointer transition-colors duration-200"
        />
        <span
          className={`text-xl font-medium transition-all duration-300 flex-grow ${
            todo.isCompleted ? 'line-through text-gray-500 italic' : 'text-gray-800'
          }`}
        >
          {todo.text}
        </span>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2">
        {!todo.isCompleted && !isEditing && (
          <button
            onClick={() => startEdit(todo.id, todo.text)}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold p-3 rounded-full shadow-md opacity-70 hover:opacity-100 transition-all duration-200 transform hover:scale-110 active:scale-90"
            title="Edit task"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
            </svg>
          </button>
        )}
        <button
          onClick={() => deleteTodo(todo.id)}
          className="bg-red-500 hover:bg-red-600 text-white font-bold p-3 rounded-full shadow-md opacity-70 hover:opacity-100 transition-all duration-200 transform hover:scale-110 active:scale-90"
          title="Delete task"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TodoItem;