import React from "react";

export default function Modal({ children, onClose }) {
  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-75 z-40"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="fixed top-1/2 left-1/2 z-50 w-11/12 max-w-lg p-6 bg-white rounded-lg shadow-lg transform -translate-x-1/2 -translate-y-1/2">
        {children}
      </div>
    </>
  );
}