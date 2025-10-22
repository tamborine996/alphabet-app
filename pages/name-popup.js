import { useState } from 'react';

export default function NamePopup() {
  const [name, setName] = useState('');
  const [showGreeting, setShowGreeting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      setShowGreeting(true);
    }
  };

  const handleClose = () => {
    setShowGreeting(false);
    setName('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center p-4">
      {/* Name Input Window */}
      {!showGreeting && (
        <div className="bg-white rounded-lg shadow-2xl w-full max-w-md overflow-hidden">
          {/* Window Title Bar */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <span className="text-white font-semibold text-sm">Name Input</span>
            <div className="w-16"></div>
          </div>

          {/* Window Content */}
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              What's your name?
            </h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name..."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-lg mb-6"
                autoFocus
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg font-semibold text-lg hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Greeting Window */}
      {showGreeting && (
        <div className="bg-white rounded-lg shadow-2xl w-full max-w-md overflow-hidden animate-bounce-in">
          {/* Window Title Bar */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <span className="text-white font-semibold text-sm">Greeting</span>
            <button
              onClick={handleClose}
              className="text-white hover:text-gray-200 font-bold text-xl"
            >
              ×
            </button>
          </div>

          {/* Window Content */}
          <div className="p-8 text-center">
            <div className="text-6xl mb-4">👋</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Hello {name}!
            </h2>
            <button
              onClick={handleClose}
              className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
