import React, { useEffect } from 'react';

/**
 * Modal component for displaying notifications or messages
 * @param {string} message - The message to display
 * @param {function} onClose - Function to close the modal
 */
const Modal = ({ message, onClose }) => {
  // Effect to automatically close modal after 3 seconds
  useEffect(() => {
    // Set a timer to auto-close the modal
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    // Clean up timer when component unmounts or dependencies change
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    // Semi-transparent overlay covering the entire screen
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
      {/* Modal dialog box */}
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full">
        <div className="text-center">
          {/* Success icon */}
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
            <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          {/* Message text */}
          <h3 className="text-lg font-medium text-gray-900 mb-4">{message}</h3>
          {/* Close button */}
          <button
            onClick={onClose}
            className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none sm:w-auto sm:text-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
