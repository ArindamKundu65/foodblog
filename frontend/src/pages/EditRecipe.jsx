import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditRecipe() {
  const [recipeData, setRecipeData] = useState({});
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const getData = async () => {
      await axios.get(`http://localhost:5000/recipe/${id}`).then((response) => {
        const res = response.data;
        setRecipeData({
          title: res.title,
          ingredients: res.ingredients.join(","),
          instructions: res.instructions,
          time: res.time,
        });
      });
    };
    getData();
  }, [id]);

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
    await axios.put(`http://localhost:5000/recipe/${id}`, recipeData, {
      headers: {
        "Content-Type": "multipart/form-data",
        authorization: "bearer " + localStorage.getItem("token"),
      },
    });
    navigate("/myRecipe");
  };

  return (
    <div className="flex justify-center items-center w-full min-h-screen bg-gray-50">
      <form
        onSubmit={onHandleSubmit}
        className="bg-white p-6 rounded-lg shadow-lg w-11/12 max-w-lg space-y-4"
      >
        <h2 className="text-2xl font-bold text-center mb-4">Edit Recipe</h2>

        <div className="flex flex-col">
          <label className="mb-1 font-medium">Title</label>
          <input
            type="text"
            name="title"
            value={recipeData.title || ""}
            onChange={onHandleChange}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium">Time</label>
          <input
            type="text"
            name="time"
            value={recipeData.time || ""}
            onChange={onHandleChange}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium">Ingredients (comma separated)</label>
          <textarea
            name="ingredients"
            rows="5"
            value={recipeData.ingredients || ""}
            onChange={onHandleChange}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
          ></textarea>
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium">Instructions</label>
          <textarea
            name="instructions"
            rows="5"
            value={recipeData.instructions || ""}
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
          Edit Recipe
        </button>
      </form>
    </div>
  );
}