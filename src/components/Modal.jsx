const Modal = ({ children, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
     <div className="bg-white dark:bg-gray-800 dark:text-white p-6 rounded shadow">
        {children}
        <button
          onClick={onClose}
          className="mt-4 bg-red-500 text-white px-4 py-1 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default Modal;