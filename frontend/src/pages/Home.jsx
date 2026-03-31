import React, { useState } from "react";
import foodRecipe from "../assets/foodRecipe.png";
import RecipeItems from "../components/RecipeItems";
import Modal from "../components/Modal";
import InputForm from "../components/InputForm";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const addRecipe = () => {
    const token = localStorage.getItem("token");
    if (token) navigate("/addRecipe");
    else setIsOpen(true);
  };

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between w-11/12 max-w-6xl mx-auto py-16 md:py-24 gap-8 md:gap-16">
        {/* Left Content */}
        <div className="flex-1 flex flex-col gap-6">
          <h1 className="text-4xl md:text-5xl font-bold">Food Recipe</h1>
          <h5 className="text-gray-700 text-base md:text-lg leading-relaxed">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout. The point
            of using Lorem Ipsum is that it has a more-or-less normal distribution
            of letters, as opposed to using 'Content here, content here', making
            it look like readable English.
          </h5>
          <button
            onClick={addRecipe}
            className="w-max bg-[#213547] text-white px-6 py-2 rounded-md hover:bg-[#2c4860] transition-colors"
          >
            Share your recipe
          </button>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center md:justify-end">
          <img
            src={foodRecipe}
            alt="Food Recipe"
            className="w-72 h-72 md:w-80 md:h-80 object-cover"
          />
        </div>
      </section>


      {/* Login Modal */}
      {isOpen && (
        <Modal onClose={() => setIsOpen(false)}>
          <InputForm setIsOpen={() => setIsOpen(false)} />
        </Modal>
      )}

      {/* Recipe Items */}
      <div className="w-11/12 max-w-6xl mx-auto mt-12">
        <RecipeItems />
      </div>
    </div>
  );
}