// src/components/Card.jsx
import React from "react";

function Card({ title, text }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
      <h3 className="text-xl font-semibold text-yellow-600 mb-3">{title}</h3>
      <p className="text-gray-600">{text}</p>
    </div>
  );
}

export default Card;