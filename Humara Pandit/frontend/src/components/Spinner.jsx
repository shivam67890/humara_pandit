// src/components/Spinner.jsx
// Reusable loading spinner — brown theme

const Spinner = ({ size = 'md' }) => {
  const sizes = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-2',
    lg: 'h-12 w-12 border-4',
  };

  return (
    <div className="flex items-center justify-center">
      <div
        className={`${sizes[size]} rounded-full border-brown-200 border-t-brown-600 animate-spin`}
      />
    </div>
  );
};

export default Spinner;
