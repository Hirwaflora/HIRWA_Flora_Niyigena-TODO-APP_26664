import React, { useState } from 'react';
import { Check, Trash2, Plus } from 'lucide-react';
import Button from './Button';

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleAdd = (e) => {
    if (e) e.preventDefault();
    if (!inputValue.trim()) return;
    
    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false
      }
    ]);
    setInputValue('');
  };

  const handleToggle = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="todo-container">
      <div className="todo-header">
        <h1>Task Master</h1>
        <p>Stay productive and organized.</p>
      </div>

      <form className="todo-form" onSubmit={handleAdd}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
          className="todo-input"
        />
        <Button 
          type="submit"
          title={<span className="btn-content"><Plus size={18} /> Add</span>}
          bgColor="var(--primary-color)" 
        />
      </form>

      <ul className="todo-list">
        {todos.length === 0 ? (
          <li className="todo-empty">You have no tasks pending! Let's get things done.</li>
        ) : (
          todos.map((todo) => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <span className="todo-text">{todo.text}</span>
              <div className="todo-actions">
                <Button
                  title={<Check size={16} />}
                  bgColor={todo.completed ? "#10b981" : "var(--bg-color)"}
                  onClick={() => handleToggle(todo.id)}
                />
                <Button
                  title={<Trash2 size={16} />}
                  bgColor="#ef4444"
                  onClick={() => handleDelete(todo.id)}
                />
              </div>
            </li>
          ))
        )}
      </ul>
      
      {todos.length > 0 && (
        <div className="todo-stats">
          <span>{todos.filter(t => t.completed).length} of {todos.length} tasks completed</span>
        </div>
      )}
    </div>
  );
};

export default Todo;
