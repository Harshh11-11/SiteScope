// Test script to demonstrate API usage
const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000';

async function testWebsiteAnalyzer() {
  try {
    console.log('🧪 Testing Website Analyzer API...\n');

    // Test health check
    console.log('1. Health Check:');
    const healthResponse = await axios.get(`${API_BASE_URL}/health`);
    console.log('✅ Health Response:', healthResponse.data);
    console.log('✅ Health check passed\n');

    // Test features endpoint
    console.log('2. Available Features:');
    const featuresResponse = await axios.get(`${API_BASE_URL}/features`);
    console.log('✅ Features Response:', featuresResponse.data);
    console.log('✅ Features retrieved\n');

    // Test website analysis
    console.log('3. Website Analysis:');
    const analysisResponse = await axios.post(`${API_BASE_URL}/analyze`, {
      url: 'https://example.com'
    });
    
    const result = analysisResponse.data;
    
    console.log('📊 Analysis Results:');
    console.log(`URL: ${result.url}`);
    console.log(`Load Time: ${result.performance.loadTime}ms`);
    console.log(`Word Count: ${result.performance.wordCount}`);
    console.log(`Request Count: ${result.performance.requestCount}`);
    console.log(`SEO Score: ${result.seo.score}/100`);
    console.log(`Page Title: ${result.metadata.title}`);
    console.log(`Tech Stack:`, result.techStack);
    console.log('✅ Analysis completed\n');

    // Test error handling
    console.log('4. Error Handling Test:');
    try {
      await axios.post(`${API_BASE_URL}/analyze`, {
        url: 'invalid-url'
      });
    } catch (error) {
      console.log(`✅ Expected error: ${error.response.data.error}`);
      console.log('✅ Error handling works\n');
    }

    // Test with another website
    console.log('5. Testing with Google:');
    try {
      const googleResponse = await axios.post(`${API_BASE_URL}/analyze`, {
        url: 'https://google.com'
      });
      
      const googleResult = googleResponse.data;
      console.log('📊 Google Analysis:');
      console.log(`URL: ${googleResult.url}`);
      console.log(`Load Time: ${googleResult.performance.loadTime}ms`);
      console.log(`SEO Score: ${googleResult.seo.score}/100`);
      console.log(`Tech Stack:`, googleResult.techStack);
      console.log('✅ Google analysis completed\n');
    } catch (error) {
      console.log(`❌ Google analysis failed: ${error.message}\n`);
    }

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
    }
  }
}

// Example usage for Next.js frontend
function nextjsExample() {
  console.log(`
🔗 Next.js Integration Examples:
================================

📁 pages/api/analyze.js:
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { url } = req.body;
    
    const response = await fetch('http://localhost:5000/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url })
    });

    const data = await response.json();
    
    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
}

📁 components/WebsiteAnalyzer.js:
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
  `);
}

// Run tests if this file is executed directly
if (require.main === module) {
  testWebsiteAnalyzer();
  nextjsExample();
}

module.exports = { testWebsiteAnalyzer };
