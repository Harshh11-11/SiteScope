import React, { useState } from 'react';
import './WebsiteAnalyzer.css';

interface AnalysisResult {
  url: string;
  timestamp: string;
  performance: {
    loadTime: number;
    requestCount: number;
    wordCount: number;
  };
  seo: {
    title: string;
    description: string;
    score: number;
    headings: {
      h1: number;
      h2: number;
      h3: number;
      h4: number;
      h5: number;
      h6: number;
    };
    images: {
      total: number;
      withAlt: number;
      withoutAlt: number;
    };
    links: {
      internal: number;
      external: number;
      total: number;
    };
  };
  metadata: {
    title: string;
    charset: string;
    viewport: string;
    language: string;
    server: string;
  };
  techStack: {
    frameworks: string[];
    cms: string[];
    analytics: string[];
    servers: string[];
  };
  resources: {
    scripts: number;
    stylesheets: number;
    images: number;
    iframes: number;
  };
  pageSize: {
    html: number;
    text: number;
  };
}

const WebsiteAnalyzer: React.FC = () => {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeWebsite = async () => {
    if (!url.trim()) {
      setError('Please enter a valid URL');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('http://localhost:5000/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: url.trim() })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Analysis failed');
      }

      setResult(data);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Analysis failed');
      console.error('Analysis failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !loading) {
      analyzeWebsite();
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="website-analyzer">
      <div className="container">
        <header className="header">
          <h1 className="title">
            <span className="title-icon">🔍</span>
            SiteScope
          </h1>
          <p className="subtitle">Advanced Website Analysis Tool</p>
        </header>

        <div className="input-section">
          <div className="input-group">
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter website URL (e.g., https://example.com)"
              className="url-input"
              disabled={loading}
            />
            <button
              onClick={analyzeWebsite}
              disabled={loading || !url.trim()}
              className="analyze-btn"
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Analyzing...
                </>
              ) : (
                <>
                  <span className="btn-icon">⚡</span>
                  Analyze
                </>
              )}
            </button>
          </div>
        </div>

        {error && (
          <div className="error-message">
            <span className="error-icon">⚠️</span>
            {error}
          </div>
        )}

        {result && (
          <div className="results-section">
            <div className="results-header">
              <h2>Analysis Results</h2>
              <div className="url-display">{result.url}</div>
            </div>

            <div className="results-grid">
              {/* Performance Section */}
              <div className="result-card performance">
                <div className="card-header">
                  <h3>🚀 Performance</h3>
                </div>
                <div className="card-content">
                  <div className="metric">
                    <span className="metric-label">Load Time</span>
                    <span className="metric-value">{result.performance.loadTime}ms</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Word Count</span>
                    <span className="metric-value">{result.performance.wordCount.toLocaleString()}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Requests</span>
                    <span className="metric-value">{result.performance.requestCount}</span>
                  </div>
                </div>
              </div>

              {/* SEO Section */}
              <div className="result-card seo">
                <div className="card-header">
                  <h3>📈 SEO Score</h3>
                  <div className="seo-score">{result.seo.score}/100</div>
                </div>
                <div className="card-content">
                  <div className="metric">
                    <span className="metric-label">Title</span>
                    <span className="metric-value">{result.metadata.title || 'Not found'}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Description</span>
                    <span className="metric-value">{result.seo.description || 'Not found'}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">H1 Tags</span>
                    <span className="metric-value">{result.seo.headings.h1}</span>
                  </div>
                </div>
              </div>

              {/* Technology Stack */}
              <div className="result-card tech">
                <div className="card-header">
                  <h3>⚙️ Technology Stack</h3>
                </div>
                <div className="card-content">
                  <div className="tech-category">
                    <span className="tech-label">Frameworks</span>
                    <span className="tech-value">
                      {result.techStack.frameworks.length > 0 
                        ? result.techStack.frameworks.join(', ') 
                        : 'None detected'}
                    </span>
                  </div>
                  <div className="tech-category">
                    <span className="tech-label">CMS</span>
                    <span className="tech-value">
                      {result.techStack.cms.length > 0 
                        ? result.techStack.cms.join(', ') 
                        : 'None detected'}
                    </span>
                  </div>
                  <div className="tech-category">
                    <span className="tech-label">Analytics</span>
                    <span className="tech-value">
                      {result.techStack.analytics.length > 0 
                        ? result.techStack.analytics.join(', ') 
                        : 'None detected'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Resources */}
              <div className="result-card resources">
                <div className="card-header">
                  <h3>📦 Resources</h3>
                </div>
                <div className="card-content">
                  <div className="metric">
                    <span className="metric-label">Images</span>
                    <span className="metric-value">{result.resources.images}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Scripts</span>
                    <span className="metric-value">{result.resources.scripts}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Stylesheets</span>
                    <span className="metric-value">{result.resources.stylesheets}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Page Size</span>
                    <span className="metric-value">{formatBytes(result.pageSize.html)}</span>
                  </div>
                </div>
              </div>

              {/* Links Analysis */}
              <div className="result-card links">
                <div className="card-header">
                  <h3>🔗 Links</h3>
                </div>
                <div className="card-content">
                  <div className="metric">
                    <span className="metric-label">Internal Links</span>
                    <span className="metric-value">{result.seo.links.internal}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">External Links</span>
                    <span className="metric-value">{result.seo.links.external}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Total Links</span>
                    <span className="metric-value">{result.seo.links.total}</span>
                  </div>
                </div>
              </div>

              {/* Images Analysis */}
              <div className="result-card images">
                <div className="card-header">
                  <h3>🖼️ Images</h3>
                </div>
                <div className="card-content">
                  <div className="metric">
                    <span className="metric-label">Total Images</span>
                    <span className="metric-value">{result.seo.images.total}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">With Alt Text</span>
                    <span className="metric-value">{result.seo.images.withAlt}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Missing Alt Text</span>
                    <span className="metric-value">{result.seo.images.withoutAlt}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WebsiteAnalyzer;
