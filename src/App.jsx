import React, { useState, useEffect } from 'react';
import MemeCard from './components/MemeCard';

function App() {
  const [memes, setMemes] = useState([]);
  const [allMemes, setAllMemes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch all memes on component mount
  useEffect(() => {
    fetchMemes();
  }, []);

  // Filter memes based on search query
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setMemes(allMemes);
    } else {
      const filtered = allMemes.filter(meme =>
        meme.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setMemes(filtered);
    }
  }, [searchQuery, allMemes]);

  const fetchMemes = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://api.imgflip.com/get_memes');
      const data = await response.json();
      
      if (data.success) {
        setAllMemes(data.data.memes);
        setMemes(data.data.memes);
      }
    } catch (error) {
      console.error('Error fetching memes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Meme Template Viewer
          </h1>
          
          {/* Search Bar */}
          <div className="max-w-4xl mx-auto">
            <input
              type="text"
              placeholder="Search memes..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full px-4 py-3 text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Loading memes...</p>
          </div>
        )}

        {/* No Results */}
        {!loading && memes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No memes found matching your search.</p>
          </div>
        )}

        {/* Meme Grid */}
        {!loading && memes.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {memes.map((meme) => (
              <MemeCard key={meme.id} meme={meme} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
