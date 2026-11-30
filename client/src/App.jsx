import { useState } from 'react';

function App() {
  const [serverStatus, setServerStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkHealth = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/health');
      const data = await res.json();
      setServerStatus(data);
    } catch (err) {
      setServerStatus({ status: 'error', message: 'Unable to reach backend API' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-6 max-w-4xl mx-auto">
      <header className="py-6 border-b border-slate-200">
        <h1 className="text-3xl font-bold text-blue-900 tracking-tight">
          AI-Powered Bank Account Onboarding Assistant
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Retail Banking — Individual Savings Account Onboarding
        </p>
      </header>

      <main className="my-10 space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <h2 className="text-xl font-semibold text-slate-800 mb-2">
            System Initialization — Milestone 1
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed mb-4">
            Frontend and backend structure initialized. Use the button below to test backend connectivity via the health check endpoint.
          </p>

          <button
            type="button"
            onClick={checkHealth}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
          >
            {loading ? 'Checking...' : 'Check Backend Health'}
          </button>

          {serverStatus && (
            <div
              className={`mt-4 p-4 rounded-md text-sm ${
                serverStatus.status === 'ok'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-rose-50 text-rose-800 border border-rose-200'
              }`}
            >
              <p className="font-semibold">Status: {serverStatus.status}</p>
              <p>{serverStatus.message}</p>
              {serverStatus.timestamp && (
                <p className="text-xs text-slate-500 mt-1">Timestamp: {serverStatus.timestamp}</p>
              )}
            </div>
          )}
        </div>
      </main>

      <footer className="py-4 border-t border-slate-200 text-center text-xs text-slate-500">
        Binary Builders — Hackathon Project &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}

export default App;
