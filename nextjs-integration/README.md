# Next.js Integration for Website Analyzer

This directory contains the Next.js integration files for the Website Analyzer backend.

## Files

- `pages/api/analyze.js` - Next.js API route that proxies requests to the Express backend
- `components/WebsiteAnalyzer.js` - React component for the frontend interface

## Setup

1. **Start the Express backend** (in the main directory):
```bash
node server.js
```

2. **Copy these files to your Next.js project**:
   - Copy `pages/api/analyze.js` to your Next.js `pages/api/` directory
   - Copy `components/WebsiteAnalyzer.js` to your Next.js `components/` directory

3. **Use the component in your pages**:
```jsx
import WebsiteAnalyzer from '../components/WebsiteAnalyzer';

export default function Home() {
  return (
    <div>
      <WebsiteAnalyzer />
    </div>
  );
}
```

## Features

- ✅ Real-time website analysis
- ✅ Performance metrics display
- ✅ SEO score calculation
- ✅ Technology stack detection
- ✅ Error handling
- ✅ Loading states
- ✅ Responsive design

## API Endpoints

The Next.js API route (`/api/analyze`) acts as a proxy to the Express backend:

- **POST** `/api/analyze` - Analyzes a website
  - Body: `{ "url": "https://example.com" }`
  - Returns: Complete analysis results

## Styling

The component uses Tailwind CSS classes. Make sure you have Tailwind CSS installed in your Next.js project:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

## Example Usage

```jsx
import { useState } from 'react';
import WebsiteAnalyzer from '../components/WebsiteAnalyzer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-8">
        <h1 className="text-4xl font-bold text-center mb-8">
          Website Analysis Tool
        </h1>
        <WebsiteAnalyzer />
      </div>
    </div>
  );
}
```
