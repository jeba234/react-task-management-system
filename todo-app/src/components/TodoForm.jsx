// components/TodoForm.jsx
import React from 'react';

const TodoForm = ({
  inputValue,
  setInputValue,
  addTodo,
  editId,
  editText,
  setEditText,
  saveEdit,
  cancelEdit
}) => {
  return (
    <form 
      onSubmit={editId ? saveEdit : addTodo} 
      className="flex flex-col sm:flex-row gap-4 mb-6"
    >
      {editId ? (
        <>
          <input
            type="text"
            className="flex-grow border-2 border-purple-400 p-4 rounded-xl text-lg focus:outline-none focus:ring-4 focus:ring-purple-200 transition-all duration-300 shadow-sm"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            autoFocus
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Save
            </button>
            <button
              type="button"
              onClick={cancelEdit}
              className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <input
            type="text"
            className="flex-grow border-2 border-gray-300 focus:border-purple-500 p-4 rounded-xl text-lg focus:outline-none focus:ring-4 focus:ring-purple-200 transition-all duration-300 shadow-sm"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="What's your next amazing task?"
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add Task
          </button>
        </>
      )}
    </form>
  );
};

export default TodoForm;