const express = require('express');
const cors = require('cors');
const axios = require('axios');
const cheerio = require('cheerio');
const { performance } = require('perf_hooks');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Tech stack detection patterns
const techPatterns = {
  frameworks: {
    'React': [/react/i, /_react/i, /reactjs/i],
    'Vue.js': [/vue\.js/i, /vuejs/i, /__vue/i],
    'Angular': [/angular/i, /ng-/i, /@angular/i],
    'Next.js': [/next\.js/i, /_next/i, /nextjs/i],
    'Nuxt.js': [/nuxt/i, /_nuxt/i],
    'Svelte': [/svelte/i],
    'jQuery': [/jquery/i, /\$\(/],
    'Bootstrap': [/bootstrap/i, /bs-/i],
    'Tailwind CSS': [/tailwind/i, /tw-/i]
  },
  cms: {
    'WordPress': [/wp-content/i, /wp-includes/i, /wordpress/i],
    'Drupal': [/drupal/i, /sites\/all/i, /sites\/default/i],
    'Joomla': [/joomla/i, /components\/com_/i],
    'Shopify': [/shopify/i, /cdn\.shopify/i]
  },
  analytics: {
    'Google Analytics': [/google-analytics/i, /gtag/i, /ga\(/i],
    'Google Tag Manager': [/googletagmanager/i, /gtm\.js/i],
    'Facebook Pixel': [/fbevents/i, /facebook\.net/i],
    'Hotjar': [/hotjar/i]
  },
  servers: {
    'Apache': [],
    'Nginx': [],
    'IIS': []
  }
};

// Helper function to detect technologies
function detectTechnologies(html, headers) {
  const detected = {
    frameworks: [],
    cms: [],
    analytics: [],
    servers: []
  };

  // Check HTML content for patterns
  Object.entries(techPatterns).forEach(([category, techs]) => {
    Object.entries(techs).forEach(([tech, patterns]) => {
      if (patterns.some(pattern => pattern.test(html))) {
        detected[category].push(tech);
      }
    });
  });

  // Check server headers
  const serverHeader = headers.server || '';
  if (serverHeader.toLowerCase().includes('apache')) detected.servers.push('Apache');
  if (serverHeader.toLowerCase().includes('nginx')) detected.servers.push('Nginx');
  if (serverHeader.toLowerCase().includes('iis')) detected.servers.push('Microsoft IIS');

  // Check other headers
  const poweredBy = headers['x-powered-by'] || '';
  if (poweredBy.toLowerCase().includes('express')) detected.frameworks.push('Express.js');
  if (poweredBy.toLowerCase().includes('php')) detected.frameworks.push('PHP');

  return detected;
}

// Helper function to analyze SEO
function analyzeSEO($) {
  const seo = {};
  
  // Basic meta tags
  seo.title = $('title').text() || '';
  seo.description = $('meta[name="description"]').attr('content') || '';
  seo.keywords = $('meta[name="keywords"]').attr('content') || '';
  
  // Open Graph tags
  seo.ogTitle = $('meta[property="og:title"]').attr('content') || '';
  seo.ogDescription = $('meta[property="og:description"]').attr('content') || '';
  seo.ogImage = $('meta[property="og:image"]').attr('content') || '';
  seo.ogUrl = $('meta[property="og:url"]').attr('content') || '';
  
  // Twitter Card tags
  seo.twitterCard = $('meta[name="twitter:card"]').attr('content') || '';
  seo.twitterTitle = $('meta[name="twitter:title"]').attr('content') || '';
  seo.twitterDescription = $('meta[name="twitter:description"]').attr('content') || '';
  
  // Headings analysis
  const headings = {};
  for (let i = 1; i <= 6; i++) {
    headings[`h${i}`] = $(`h${i}`).length;
  }
  seo.headings = headings;
  
  // Images analysis
  const images = $('img');
  const imagesWithAlt = $('img[alt]');
  seo.images = {
    total: images.length,
    withAlt: imagesWithAlt.length,
    withoutAlt: images.length - imagesWithAlt.length
  };
  
  // Links analysis
  const internalLinks = $('a[href^="/"], a[href*="' + seo.ogUrl + '"]');
  const externalLinks = $('a[href^="http"]:not([href*="' + seo.ogUrl + '"])');
  seo.links = {
    internal: internalLinks.length,
    external: externalLinks.length,
    total: $('a[href]').length
  };
  
  // SEO Score calculation (basic)
  let score = 0;
  if (seo.title && seo.title.length > 0 && seo.title.length <= 60) score += 20;
  if (seo.description && seo.description.length > 0 && seo.description.length <= 160) score += 20;
  if (seo.headings.h1 === 1) score += 15;
  if (seo.images.withoutAlt === 0 && seo.images.total > 0) score += 15;
  if (seo.ogTitle && seo.ogDescription) score += 15;
  if ($('meta[name="viewport"]').length > 0) score += 15;
  
  seo.score = score;
  
  return seo;
}

// Helper function to get page metadata
function getPageMetadata($, headers, url) {
  const metadata = {};
  
  // Basic info
  metadata.url = url;
  metadata.title = $('title').text() || '';
  metadata.charset = $('meta[charset]').attr('charset') || 
                    $('meta[http-equiv="Content-Type"]').attr('content')?.match(/charset=([^;]+)/)?.[1] || '';
  
  // Viewport
  metadata.viewport = $('meta[name="viewport"]').attr('content') || '';
  
  // Language
  metadata.language = $('html').attr('lang') || '';
  
  // Canonical URL
  metadata.canonical = $('link[rel="canonical"]').attr('href') || '';
  
  // Robots
  metadata.robots = $('meta[name="robots"]').attr('content') || '';
  
  // Favicon
  metadata.favicon = $('link[rel="icon"], link[rel="shortcut icon"]').attr('href') || '';
  
  // Status code
  metadata.statusCode = 200; // Default, should be set from actual response
  
  // Content type
  metadata.contentType = headers['content-type'] || '';
  
  // Last modified
  metadata.lastModified = headers['last-modified'] || '';
  
  // Server
  metadata.server = headers.server || '';
  
  return metadata;
}

// Helper function to count words
function countWords(text) {
  return text.trim().split(/\s+/).filter(word => word.length > 0).length;
}

// Main analysis endpoint
app.post('/analyze', async (req, res) => {
  try {
    const { url } = req.body;
    
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }
    
    // Validate URL
    let targetUrl;
    try {
      targetUrl = new URL(url.startsWith('http') ? url : `https://${url}`);
    } catch (e) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }
    
    const startTime = performance.now();
    let requestCount = 0;
    
    // Create axios instance to track requests
    const axiosInstance = axios.create({
      timeout: 30000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    });
    
    // Intercept requests to count them
    axiosInstance.interceptors.request.use(config => {
      requestCount++;
      return config;
    });
    
    // Fetch the webpage
    const response = await axiosInstance.get(targetUrl.toString());
    const html = response.data;
    const headers = response.headers;
    
    const endTime = performance.now();
    const loadTime = Math.round(endTime - startTime);
    
    // Parse HTML with Cheerio
    const $ = cheerio.load(html);
    
    // Remove script and style content for text analysis
    $('script, style').remove();
    const textContent = $.text();
    const wordCount = countWords(textContent);
    
    // Perform all analyses
    const seoAnalysis = analyzeSEO($);
    const metadata = getPageMetadata($, headers, targetUrl.toString());
    const techStack = detectTechnologies(html, headers);
    
    // Count different types of resources
    const resources = {
      scripts: $('script[src]').length,
      stylesheets: $('link[rel="stylesheet"]').length,
      images: $('img[src]').length,
      iframes: $('iframe').length
    };
    
    // Response data
    const analysisResult = {
      url: targetUrl.toString(),
      timestamp: new Date().toISOString(),
      performance: {
        loadTime,
        requestCount,
        wordCount
      },
      seo: seoAnalysis,
      metadata,
      techStack,
      resources,
      pageSize: {
        html: Buffer.byteLength(html, 'utf8'),
        text: Buffer.byteLength(textContent, 'utf8')
      }
    };
    
    res.json(analysisResult);
    
  } catch (error) {
    console.error('Analysis error:', error.message);
    
    let errorMessage = 'Failed to analyze website';
    let statusCode = 500;
    
    if (error.code === 'ENOTFOUND') {
      errorMessage = 'Website not found or unreachable';
      statusCode = 404;
    } else if (error.code === 'ECONNREFUSED') {
      errorMessage = 'Connection refused by the server';
      statusCode = 503;
    } else if (error.code === 'ETIMEDOUT') {
      errorMessage = 'Request timed out';
      statusCode = 408;
    } else if (error.response?.status) {
      errorMessage = `Server returned ${error.response.status} status`;
      statusCode = error.response.status;
    }
    
    res.status(statusCode).json({ 
      error: errorMessage,
      details: error.message 
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Get supported analysis features
app.get('/features', (req, res) => {
  res.json({
    features: [
      'SEO Analysis',
      'Page Metadata',
      'Load Time Measurement',
      'Request Count Tracking',
      'Word Count Analysis',
      'Technology Stack Detection',
      'Resource Analysis',
      'Page Size Calculation'
    ],
    techDetection: Object.keys(techPatterns)
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Website Analyzer API running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`Features: http://localhost:${PORT}/features`);
  console.log(`Main endpoint: POST http://localhost:${PORT}/analyze`);
});

module.exports = app;
