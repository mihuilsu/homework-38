const Button = ({ text, type = 'button', onClick }) => {
  return (
    <button 
      type={type}
      onClick={onClick}
      className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 font-medium"
    >
      {text}
    </button>
  );
};

export default Button;