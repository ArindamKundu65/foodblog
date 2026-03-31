import React, { useEffect, useState } from "react";
import { Link, useLoaderData, useNavigate } from "react-router-dom";
import { BsStopwatchFill } from "react-icons/bs";
import { FaHeart } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import axios from "axios";

export default function RecipeItems() {
  const recipes = useLoaderData();
  const [allRecipes, setAllRecipes] = useState([]);
  let path = window.location.pathname === "/myRecipe";
  let favItems = JSON.parse(localStorage.getItem("fav")) ?? [];
  const [isFavRecipe, setIsFavRecipe] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setAllRecipes(recipes);
  }, [recipes]);

  const onDelete = async (id) => {
    await axios.delete(`http://localhost:5000/recipe/${id}`).then((res) => console.log(res));
    setAllRecipes((recipes) => recipes.filter((recipe) => recipe._id !== id));
    let filterItem = favItems.filter((recipe) => recipe._id !== id);
    localStorage.setItem("fav", JSON.stringify(filterItem));
  };

  const favRecipe = (item) => {
    let filterItem = favItems.filter((recipe) => recipe._id !== item._id);
    favItems =
      favItems.filter((recipe) => recipe._id === item._id).length === 0
        ? [...favItems, item]
        : filterItem;
    localStorage.setItem("fav", JSON.stringify(favItems));
    setIsFavRecipe((pre) => !pre);
  };

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] gap-10 w-4/5 mx-auto cursor-pointer">
      {allRecipes?.map((item, index) => (
       <div
       key={index}
       className="bg-white shadow-md rounded-md overflow-hidden hover:shadow-lg transition max-w-xs mx-auto"
       onDoubleClick={() => navigate(`/recipe/${item._id}`)}
     >
          <img
            src={`http://localhost:5000/images/${item.coverImage}`}
            alt={item.title}
             className="w-full h-auto max-h-48 object-contain"
          />
          <div className="bg-[#d4f6e8] p-4">
            <div className="text-sm font-medium mb-1">{item.title}</div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1 text-xs font-medium">
                <BsStopwatchFill />
                {item.time}
              </div>

              {!path ? (
                <FaHeart
                  onClick={() => favRecipe(item)}
                  className={`cursor-pointer ${favItems.some((res) => res._id === item._id) ? "text-red-600" : "text-gray-700"}`}
                />
              ) : (
                <div className="flex items-center gap-2 text-lg">
                  <Link to={`/editRecipe/${item._id}`} className="text-black hover:text-gray-800">
                    <FaEdit />
                  </Link>
                  <MdDelete
                    onClick={() => onDelete(item._id)}
                    className="text-red-600 cursor-pointer hover:text-red-800"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}