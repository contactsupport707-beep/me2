import React from 'react';
import { Analytics } from '@vercel/analytics/react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      <div className="container mx-auto px-4 py-16">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Bloom & Box
          </h1>
          <p className="text-xl text-gray-600">
            A luxury e-commerce platform for premium gifting and hampers
          </p>
        </header>

        <main className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Welcome to Bloom & Box
            </h2>
            <p className="text-gray-600 mb-4">
              Discover our curated collection of premium gifts and luxury hampers.
            </p>
            <p className="text-gray-600">
              Vercel Web Analytics is now integrated and tracking page views.
            </p>
          </div>
        </main>
      </div>
      <Analytics />
    </div>
  );
}

export default App;
