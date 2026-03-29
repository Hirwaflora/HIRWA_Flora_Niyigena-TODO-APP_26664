import React from 'react';

const Button = ({ title, bgColor, onClick, type = "button" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{ backgroundColor: bgColor }}
      className="custom-button"
    >
      {title}
    </button>
  );
};

export default Button;
