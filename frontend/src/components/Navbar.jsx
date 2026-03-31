import React, { useEffect, useState } from "react";
import Modal from "./Modal";
import InputForm from "./InputForm";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  let token = localStorage.getItem("token");
  const [isLogin, setIsLogin] = useState(token ? false : true);
  let user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    setIsLogin(token ? false : true);
  }, [token]);

  const checkLogin = () => {
    if (token) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setIsLogin(true);
    } else {
      setIsOpen(true);
    }
  };

  return (
    <>
      <header className="fixed top-0 w-full bg-white shadow-md z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-4">
          <h2 className="text-xl font-bold">Food Blog</h2>
          <ul className="flex gap-6 items-center">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "text-black font-medium"
                    : "text-gray-700 hover:text-black transition"
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to={!isLogin ? "/myRecipe" : "/"}
                onClick={() => isLogin && setIsOpen(true)}
                className={({ isActive }) =>
                  isActive
                    ? "text-black font-medium"
                    : "text-gray-700 hover:text-black transition"
                }
              >
                My Recipe
              </NavLink>
            </li>
            <li>
              <NavLink
                to={!isLogin ? "/favRecipe" : "/"}
                onClick={() => isLogin && setIsOpen(true)}
                className={({ isActive }) =>
                  isActive
                    ? "text-black font-medium"
                    : "text-gray-700 hover:text-black transition"
                }
              >
                Favourites
              </NavLink>
            </li>
            <li>
              <p
                onClick={checkLogin}
                className="cursor-pointer font-medium text-gray-700 hover:text-black transition"
              >
                {isLogin
                  ? "Login"
                  : `Logout${user?.email ? ` (${user.email})` : ""}`}
              </p>
            </li>
          </ul>
        </div>
      </header>

      {/* Modal */}
      {isOpen && (
        <Modal onClose={() => setIsOpen(false)}>
          <InputForm setIsOpen={() => setIsOpen(false)} />
        </Modal>
      )}
    </>
  );
}