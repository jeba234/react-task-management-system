import React, { useState, useEffect } from 'react';

const App = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Load todos from localStorage on initial render
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
    setIsLoading(false);
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos, isLoading]);

  const addTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') {
      return;
    }
    const newTodo = {
      id: Date.now(),
      text: inputValue.trim(),
      isCompleted: false,
      createdAt: new Date().toISOString(),
    };
    setTodos([newTodo, ...todos]);
    setInputValue('');
  };

  const toggleTodoCompletion = (id) => {
    const updatedTodos = todos.map(todo => {
      if (todo.id === id) {
        return { ...todo, isCompleted: !todo.isCompleted };
      }
      return todo;
    });
    setTodos(updatedTodos);
  };

  const deleteTodo = (id) => {
    const updatedTodos = todos.filter(todo => todo.id !== id);
    setTodos(updatedTodos);
  };

  const startEdit = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  const saveEdit = (e) => {
    e.preventDefault();
    if (editText.trim() === '') {
      cancelEdit();
      return;
    }
    
    const updatedTodos = todos.map(todo => {
      if (todo.id === editId) {
        return { ...todo, text: editText.trim() };
      }
      return todo;
    });
    
    setTodos(updatedTodos);
    cancelEdit();
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditText('');
  };

  const clearCompleted = () => {
    const updatedTodos = todos.filter(todo => !todo.isCompleted);
    setTodos(updatedTodos);
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.isCompleted;
    if (filter === 'completed') return todo.isCompleted;
    return true;
  });

  const completedCount = todos.filter(todo => todo.isCompleted).length;
  const activeCount = todos.length - completedCount;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-indigo-800">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-indigo-800 p-6 font-sans antialiased text-gray-800">
      <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 w-full max-w-lg transform transition-all duration-500 ease-in-out hover:scale-105 hover:shadow-3xl">
        <h1 className="text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-700 mb-10 tracking-tight leading-tight">
          My Tasks
        </h1>

        {/* Form for adding/editing todos */}
        <form onSubmit={editId ? saveEdit : addTodo} className="flex flex-col sm:flex-row gap-4 mb-6">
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
                placeholder="What's your task?"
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

        {/* Filter buttons and stats */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                filter === 'all'
                  ? 'bg-purple-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({todos.length})
            </button>
            <button
              onClick={() => setFilter('active')}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                filter === 'active'
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Active ({activeCount})
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                filter === 'completed'
                  ? 'bg-green-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Completed ({completedCount})
            </button>
          </div>
          
          {completedCount > 0 && (
            <button
              onClick={clearCompleted}
              className="px-4 py-2 bg-red-100 text-red-700 hover:bg-red-200 rounded-xl font-medium transition-all duration-300 flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              Clear Completed
            </button>
          )}
        </div>

        {/* Todo list */}
        <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
          {filteredTodos.length === 0 ? (
            <div className="text-center text-gray-500 text-xl py-12 animate-pulse">
              {filter === 'completed' 
                ? 'No completed tasks yet!' 
                : filter === 'active' 
                ? 'No active tasks - add some!' 
                : 'You\'re all set! Ready for a new challenge?'}
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <div
                key={todo.id}
                className={`flex items-center justify-between p-5 rounded-2xl shadow-md transition-all duration-300 ease-in-out transform hover:scale-[1.02] cursor-pointer
                  ${todo.isCompleted
                    ? 'bg-gradient-to-r from-green-100 to-green-200 border-l-8 border-green-500 opacity-80'
                    : 'bg-white border-l-8 border-purple-400 hover:shadow-lg'
                  } ${editId === todo.id ? 'ring-2 ring-purple-500 ring-opacity-50' : ''}`}
              >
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

                <div className="flex gap-2">
                  {!todo.isCompleted && editId !== todo.id && (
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
            ))
          )}
        </div>

        {/* Footer with productivity tip */}
        <div className="mt-8 text-center text-sm text-gray-500">
          {todos.length > 0 && (
            <p>
              {completedCount === todos.length 
                ? 'Amazing! You completed all tasks! 🎉' 
                : `You've completed ${completedCount} of ${todos.length} tasks. Keep going!`}
            </p>
          )}
          <p className="mt-2 italic">Pro tip: Try focusing on one task at a time for better productivity</p>
        </div>
      </div>
    </div>
  );
};

export default App;