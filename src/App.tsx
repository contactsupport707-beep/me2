import { Analytics } from '@vercel/analytics/react';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to My App
        </h1>
        <p className="text-lg text-gray-600">
          Powered by Vite + React with Vercel Analytics
        </p>
      </div>
      <Analytics />
    </div>
  );
}

export default App;
