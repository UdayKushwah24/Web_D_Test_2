import React from 'react';

const MemeCard = ({ meme }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative">
        <img 
          src={meme.url} 
          alt={meme.name}
          className="w-full h-64 object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-800 truncate">
          {meme.name}
        </h3>
      </div>
    </div>
  );
};

export default MemeCard;
