import { useState } from 'react';

export default function WebsiteAnalyzer() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const analyzeWebsite = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Analysis failed');
      }
      
      setResult(data);
    } catch (error) {
      setError(error.message);
      console.error('Analysis failed:', error);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Website Analyzer</h1>
      
      <div className="mb-6">
        <input 
          value={url} 
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter website URL (e.g., https://example.com)"
          className="w-full p-3 border border-gray-300 rounded-lg"
        />
        <button 
          onClick={analyzeWebsite} 
          disabled={loading || !url}
          className="mt-2 px-6 py-3 bg-blue-600 text-white rounded-lg disabled:bg-gray-400"
        >
          {loading ? 'Analyzing...' : 'Analyze Website'}
        </button>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          Error: {error}
        </div>
      )}

      {result && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">Analysis Results</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Performance</h3>
              <p>Load Time: {result.performance.loadTime}ms</p>
              <p>Word Count: {result.performance.wordCount}</p>
              <p>Request Count: {result.performance.requestCount}</p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-2">SEO</h3>
              <p>SEO Score: {result.seo.score}/100</p>
              <p>Title: {result.metadata.title}</p>
              <p>Description: {result.seo.description}</p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-2">Technology Stack</h3>
              <p>Frameworks: {result.techStack.frameworks.join(', ') || 'None detected'}</p>
              <p>CMS: {result.techStack.cms.join(', ') || 'None detected'}</p>
              <p>Analytics: {result.techStack.analytics.join(', ') || 'None detected'}</p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-2">Resources</h3>
              <p>Images: {result.resources.images}</p>
              <p>Scripts: {result.resources.scripts}</p>
              <p>Stylesheets: {result.resources.stylesheets}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
