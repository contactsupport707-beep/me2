import { Analytics } from '@vercel/analytics/react';

function App() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to My App
          </h1>
          <p className="text-lg text-gray-700 mb-6">
            This is a React application built with Vite and configured with Vercel Web Analytics.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h2 className="text-xl font-semibold text-blue-900 mb-2">
              ✅ Vercel Analytics Installed
            </h2>
            <p className="text-blue-800">
              Your application is now tracking page views and web vitals with Vercel Analytics.
            </p>
          </div>
        </div>
      </div>
      <Analytics />
    </>
  );
}

export default App;
