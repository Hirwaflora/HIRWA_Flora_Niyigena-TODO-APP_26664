import React from 'react';
import Todo from './components/Todo';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      <Todo />
    </div>
  );
}

export default App;
