import { Analytics } from '@vercel/analytics/react';

function App() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Bloom & Box
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            A luxury e-commerce platform for premium gifting and hampers
          </p>
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
            <p className="text-sm text-blue-700">
              ✓ Vercel Web Analytics is now configured and tracking page views
            </p>
          </div>
          <p className="text-gray-700">
            This app is powered by Google AI Studio and deployed with Vercel Analytics enabled.
          </p>
        </div>
      </div>
      <Analytics />
    </>
  );
}

export default App;
