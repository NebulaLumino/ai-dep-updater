'use client';

import { useState } from 'react';

export default function DepUpdaterPage() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError('');
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: input }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setResult(data.result || '');
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <header className="border-b border-white/10 bg-black/30 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-lg font-bold shadow-lg">
            ⬆
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">AI Dependency Updater</h1>
            <p className="text-xs text-blue-300/80">Breaking Change Detector &amp; Migration Guide</p>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-8 flex flex-col gap-6">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <label className="block text-sm font-medium text-blue-300 mb-2">
            Paste your <code className="bg-white/10 px-1.5 py-0.5 rounded text-xs">package.json</code> or list dependencies
          </label>
          <textarea
            className="w-full h-48 bg-black/40 border border-white/15 rounded-xl p-4 text-sm text-gray-200 font-mono placeholder-gray-600 focus:outline-none focus:border-blue-500/60 resize-none"
            placeholder={'{\n  "dependencies": {\n    "react": "^17.0.0",\n    "lodash": "^4.17.20"\n  }\n}\n\n// Or paste: react@17, lodash@4, express@4'}
            value={input}
            onChange={e => setInput(e.target.value)}
          />
          <div className="flex items-center gap-3 mt-4">
            <button
              onClick={generate}
              disabled={loading || !input.trim()}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 disabled:from-gray-700 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-blue-900/30"
            >
              {loading ? '🔄 Analyzing...' : '🔍 Detect Breaking Changes'}
            </button>
            <button onClick={() => { setInput(''); setResult(''); setError(''); }}
              className="px-4 py-2.5 text-gray-400 hover:text-white transition-colors text-sm">
              Clear
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-4 text-red-300 text-sm">
            ⚠️ {error}
          </div>
        )}

        {result && (
          <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="bg-black/30 px-6 py-3 border-b border-white/10 flex items-center justify-between">
              <span className="text-sm font-medium text-blue-300">Analysis Result</span>
              <button
                onClick={() => navigator.clipboard.writeText(result)}
                className="text-xs text-gray-500 hover:text-white transition-colors"
              >
                📋 Copy
              </button>
            </div>
            <pre className="p-6 text-sm text-gray-300 whitespace-pre-wrap font-mono leading-relaxed max-h-[600px] overflow-y-auto">
              {result}
            </pre>
          </div>
        )}
      </main>
    </div>
  );
}
