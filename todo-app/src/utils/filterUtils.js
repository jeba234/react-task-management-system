// utils/filterUtils.js
export const getFilteredTodos = (todos, filter) => {
  switch (filter) {
    case 'active':
      return todos.filter(todo => !todo.isCompleted);
    case 'completed':
      return todos.filter(todo => todo.isCompleted);
    default:
      return todos;
  }
};