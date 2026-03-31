import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddFoodRecipe() {
  const [recipeData, setRecipeData] = useState({});
  const navigate = useNavigate();

  const onHandleChange = (e) => {
    let val =
      e.target.name === "ingredients"
        ? e.target.value.split(",")
        : e.target.name === "file"
        ? e.target.files[0]
        : e.target.value;
    setRecipeData((pre) => ({ ...pre, [e.target.name]: val }));
  };

  const onHandleSubmit = async (e) => {
    e.preventDefault();
    console.log(recipeData);
    await axios.post("http://localhost:5000/recipe", recipeData, {
      headers: {
        "Content-Type": "multipart/form-data",
        authorization: "bearer " + localStorage.getItem("token"),
      },
    });
    navigate("/");
  };

  return (
    <div className="flex justify-center items-center w-full min-h-screen bg-gray-50">
      <form
        onSubmit={onHandleSubmit}
        className="bg-white p-6 rounded-lg shadow-lg w-11/12 max-w-lg space-y-4"
      >
        <h2 className="text-2xl font-bold text-center mb-4">Add New Recipe</h2>

        <div className="flex flex-col">
          <label className="mb-1 font-medium">Title</label>
          <input
            type="text"
            name="title"
            onChange={onHandleChange}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium">Time</label>
          <input
            type="text"
            name="time"
            onChange={onHandleChange}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium">Ingredients (comma separated)</label>
          <textarea
            name="ingredients"
            rows="5"
            onChange={onHandleChange}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
          ></textarea>
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium">Instructions</label>
          <textarea
            name="instructions"
            rows="5"
            onChange={onHandleChange}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
          ></textarea>
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium">Recipe Image</label>
          <input
            type="file"
            name="file"
            onChange={onHandleChange}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-700 text-white py-2 rounded-md hover:bg-blue-800 transition-colors"
        >
          Add Recipe
        </button>
      </form>
    </div>
  );
}