import React from "react";

const Button = ({ children, type = "submit" }) => {
  return (
    <button
      type={type}
      className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition duration-200 flex justify-center items-center"
    >
      {children}
    </button>
  );
};

export default Button;