import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Welcome to Bloom & Box
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          A luxury e-commerce platform for premium gifting and hampers
        </p>
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
          <h2 className="text-2xl font-semibold mb-4">Counter Demo</h2>
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-colors"
            onClick={() => setCount((count) => count + 1)}
          >
            Count is {count}
          </button>
          <p className="mt-6 text-gray-500 text-sm">
            Vercel Analytics is now configured and tracking page views
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
