import React from 'react';

const Loading = () => {
  return (
    <div className="bg-black w-full h-screen flex flex-col items-center justify-center">
      {/* Spinner */}
      <div className="w-12 h-12 border-4 border-t-blue-500 border-b-blue-500 rounded-full animate-spin mb-4"></div>
      {/* Loading text */}
      <p className="text-white text-lg">Loading...</p>
    </div>
  );
};

export default Loading;
