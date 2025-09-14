import React, { useState } from 'react';

const TodoList = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Set up project repository', completed: true, assignee: '@Alex', priority: 'high' },
    { id: 2, text: 'Design database schema', completed: false, assignee: '@Sarah', priority: 'high' },
    { id: 3, text: 'Create wireframes', completed: false, assignee: '@Mike', priority: 'medium' },
    { id: 4, text: 'Set up CI/CD pipeline', completed: false, assignee: '@Alex', priority: 'low' }
  ]);
  
  const [newTask, setNewTask] = useState('');
  const [assignee, setAssignee] = useState('');
  const [priority, setPriority] = useState('medium');

  const addTodo = () => {
    if (newTask.trim()) {
      const newTodo = {
        id: Date.now(),
        text: newTask,
        completed: false,
        assignee: assignee || '@Anonymous',
        priority: priority
      };
      setTodos([...todos, newTodo]);
      setNewTask('');
      setAssignee('');
      setPriority('medium');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
            <span className="text-green-600 text-lg">✅</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Shared To-Do List</h3>
        </div>
        <span className="text-sm text-gray-500">{completedCount}/{totalCount} completed</span>
      </div>

      {/* Add new task form */}
      <div className="mb-4 p-4 bg-gray-50 rounded-lg">
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Add new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="Assignee"
              value={assignee}
              onChange={(e) => setAssignee(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <button
            onClick={addTodo}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            ➕ Add Task
          </button>
        </div>
      </div>

      {/* Todo list */}
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {todos.map(todo => (
          <div
            key={todo.id}
            className={`flex items-center p-3 rounded-lg border ${
              todo.completed ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'
            }`}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
            />
            <div className="flex-1 ml-3">
              <p className={`text-sm ${todo.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                {todo.text}
              </p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-xs text-gray-500">{todo.assignee}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(todo.priority)}`}>
                  {todo.priority}
                </span>
              </div>
            </div>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="text-red-500 hover:text-red-700 p-1"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

      {todos.length === 0 && (
        <div className="text-center text-gray-500 py-8">
          <p>No tasks yet. Add one above! 📝</p>
        </div>
      )}
    </div>
  );
};

export default TodoList;
