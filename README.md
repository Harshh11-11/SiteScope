# SiteScope - Advanced Website Analysis Tool

A comprehensive website analysis platform with a modern React/TypeScript frontend and Express.js backend. Analyze any website's SEO performance, technology stack, loading speed, and technical metadata.

## 🌟 Features

### Backend Analysis
- **SEO Analysis**: Meta tags, headings, images, links, and SEO scoring
- **Performance Metrics**: Load time, request count, word count, page size
- **Technology Detection**: Frameworks, CMS, analytics, servers
- **Page Metadata**: Title, charset, viewport, language, canonical URLs
- **Resource Analysis**: Scripts, stylesheets, images, iframes

### Frontend Interface
- **Modern UI**: Beautiful, responsive design with gradient backgrounds
- **Real-time Analysis**: Live website analysis with loading states
- **Comprehensive Results**: Detailed breakdown of all metrics
- **Error Handling**: User-friendly error messages
- **Mobile Responsive**: Works perfectly on all devices

## 🚀 Quick Start

### Prerequisites
- Node.js >= 14.0.0
- npm or yarn

### Installation

1. **Clone and install dependencies:**
```bash
git clone <repository-url>
cd sitescope-website-analyzer
npm install
```

2. **Start the backend server:**
```bash
npm run dev
```

3. **In a new terminal, start the frontend:**
```bash
npm run dev:frontend
```

4. **Open your browser:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📁 Project Structure

```
sitescope-website-analyzer/
├── server.js                 # Express.js backend server
├── src/                      # React/TypeScript frontend
│   ├── main.tsx             # App entry point
│   ├── App.tsx              # Main App component
│   ├── components/          # React components
│   │   └── WebsiteAnalyzer.tsx
│   └── index.css            # Global styles
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
└── README.md               # This file
```

## 🔧 Available Scripts

### Backend
- `npm start` - Start the Express server
- `npm run dev` - Start with nodemon (auto-restart)

### Frontend
- `npm run dev:frontend` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🌐 API Endpoints

### Health Check
```bash
GET http://localhost:5000/health
```

### Get Features
```bash
GET http://localhost:5000/features
```

### Analyze Website
```bash
POST http://localhost:5000/analyze
Content-Type: application/json

{
  "url": "https://example.com"
}
```

## 🎨 Frontend Features

### Modern Design
- Gradient backgrounds and smooth animations
- Card-based layout for easy reading
- Color-coded sections for different metrics
- Responsive grid system

### User Experience
- Real-time loading states with spinners
- Error handling with clear messages
- Keyboard support (Enter to analyze)
- Mobile-optimized interface

### Analysis Display
- **Performance Metrics**: Load time, word count, requests
- **SEO Score**: 0-100 scoring system
- **Technology Stack**: Detected frameworks, CMS, analytics
- **Resources**: Images, scripts, stylesheets count
- **Links Analysis**: Internal/external link breakdown
- **Images Analysis**: Alt text compliance

## 🛠️ Technology Stack

### Backend
- **Express.js** - Web framework
- **Axios** - HTTP client
- **Cheerio** - HTML parsing
- **CORS** - Cross-origin support

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **CSS3** - Styling with gradients and animations

## 🔍 Analysis Capabilities

### SEO Analysis
- Title and meta description analysis
- Heading structure (H1-H6)
- Image alt text compliance
- Internal/external link analysis
- SEO scoring algorithm

### Technology Detection
- **Frameworks**: React, Vue.js, Angular, Next.js, Nuxt.js, Svelte
- **CMS**: WordPress, Drupal, Joomla, Shopify
- **Analytics**: Google Analytics, Google Tag Manager, Facebook Pixel
- **Servers**: Apache, Nginx, Microsoft IIS

### Performance Metrics
- Page load time measurement
- Request count tracking
- Word count analysis
- Page size calculation
- Resource counting

## 🎯 Usage Examples

### Basic Analysis
1. Enter a website URL in the input field
2. Click "Analyze" or press Enter
3. View comprehensive results in organized cards

### Example URLs to Test
- https://example.com
- https://google.com
- https://github.com
- https://stackoverflow.com

## 🔧 Development

### Backend Development
```bash
# Start backend with auto-restart
npm run dev

# Test API endpoints
node test-api.js
```

### Frontend Development
```bash
# Start frontend dev server
npm run dev:frontend

# Build for production
npm run build
```

### Testing
```bash
# Test all endpoints
node test-api.js

# Test with curl
curl -X POST http://localhost:5000/analyze \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com"}'
```

## 🌟 Screenshots

The application features:
- Beautiful gradient background
- Modern card-based layout
- Real-time analysis results
- Responsive design
- Professional typography

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

If you encounter any issues or have questions:
1. Check the console for error messages
2. Ensure both backend and frontend are running
3. Verify the URL format (include http/https)
4. Check network connectivity

---

**SiteScope** - Your comprehensive website analysis companion! 🔍✨
