import { Analytics } from '@vercel/analytics/react';

function App() {
  return (
    <>
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Bloom & Box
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
