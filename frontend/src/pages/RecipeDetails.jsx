import React from "react";
import profileImg from "../assets/profile.png";
import { useLoaderData } from "react-router-dom";

export default function RecipeDetails() {
  const recipe = useLoaderData();

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 space-y-6">
      {/* Profile */}
      <div className="flex items-center gap-4">
        <img
          src={profileImg}
          alt="Profile"
          className="w-12 h-12 rounded-full object-cover"
        />
        <h5 className="text-gray-700 font-medium">{recipe.email}</h5>
      </div>

      {/* Title */}
      <h3 className="text-3xl font-bold text-gray-900">{recipe.title}</h3>

      {/* Recipe Image */}
      <img
        src={`http://localhost:5000/images/${recipe.coverImage}`}
        alt={recipe.title}
         className="w-full max-w-md h-64 md:h-80 object-cover rounded-md mx-auto"
      />

      {/* Recipe Details */}
      <div className="flex flex-col md:flex-row gap-8 mt-6">
        {/* Ingredients */}
        <div className="flex-1 bg-gray-50 p-4 rounded-lg shadow-sm">
          <h4 className="text-xl font-semibold mb-2">Ingredients</h4>
          <ul className="list-disc list-inside space-y-1">
            {recipe.ingredients.map((item, index) => (
              <li key={index} className="text-gray-700">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Instructions */}
        <div className="flex-1 bg-gray-50 p-4 rounded-lg shadow-sm">
          <h4 className="text-xl font-semibold mb-2">Instructions</h4>
          <p className="text-gray-700 whitespace-pre-line">{recipe.instructions}</p>
        </div>
      </div>
    </div>
  );
}

