#!/bin/bash

echo "🧪 Testing Website Analyzer Backend Endpoints"
echo "=============================================="
echo ""

# Test health endpoint
echo "1. Testing Health Endpoint:"
curl -X GET http://localhost:5000/health
echo ""
echo ""

# Test features endpoint
echo "2. Testing Features Endpoint:"
curl -X GET http://localhost:5000/features
echo ""
echo ""

# Test analyze endpoint with example.com
echo "3. Testing Analyze Endpoint with example.com:"
curl -X POST http://localhost:5000/analyze \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com"}'
echo ""
echo ""

# Test analyze endpoint with google.com
echo "4. Testing Analyze Endpoint with google.com:"
curl -X POST http://localhost:5000/analyze \
  -H "Content-Type: application/json" \
  -d '{"url": "https://google.com"}'
echo ""
echo ""

# Test error handling with invalid URL
echo "5. Testing Error Handling (Invalid URL):"
curl -X POST http://localhost:5000/analyze \
  -H "Content-Type: application/json" \
  -d '{"url": "invalid-url"}'
echo ""
echo ""

# Test error handling with missing URL
echo "6. Testing Error Handling (Missing URL):"
curl -X POST http://localhost:5000/analyze \
  -H "Content-Type: application/json" \
  -d '{}'
echo ""
echo ""

# Test 404 endpoint
echo "7. Testing 404 Endpoint:"
curl -X GET http://localhost:5000/nonexistent
echo ""
echo ""

echo "🎉 All curl tests completed!"
