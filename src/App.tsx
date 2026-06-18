import { Analytics } from '@vercel/analytics/react';

function App() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Welcome to Bloom & Box
          </h1>
          <p className="text-xl text-gray-600">
            A luxury e-commerce platform for premium gifting and hampers
          </p>
        </div>
      </div>
      <Analytics />
    </>
  )
}

export default App
