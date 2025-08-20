const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function testEndpoints() {
  console.log('🧪 Testing Website Analyzer Backend Endpoints\n');

  try {
    // Test health endpoint
    console.log('1. Testing Health Endpoint:');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health Check:', healthResponse.data);
    console.log('');

    // Test features endpoint
    console.log('2. Testing Features Endpoint:');
    const featuresResponse = await axios.get(`${BASE_URL}/features`);
    console.log('✅ Features:', featuresResponse.data);
    console.log('');

    // Test analyze endpoint with a sample website
    console.log('3. Testing Analyze Endpoint:');
    const analyzeResponse = await axios.post(`${BASE_URL}/analyze`, {
      url: 'https://example.com'
    });
    console.log('✅ Analysis Result:');
    console.log('   URL:', analyzeResponse.data.url);
    console.log('   Load Time:', analyzeResponse.data.performance.loadTime + 'ms');
    console.log('   Word Count:', analyzeResponse.data.performance.wordCount);
    console.log('   SEO Score:', analyzeResponse.data.seo.score);
    console.log('   Technologies Detected:', analyzeResponse.data.techStack);
    console.log('');

    // Test analyze endpoint with another website
    console.log('4. Testing Analyze Endpoint with Google:');
    const googleResponse = await axios.post(`${BASE_URL}/analyze`, {
      url: 'https://google.com'
    });
    console.log('✅ Google Analysis:');
    console.log('   URL:', googleResponse.data.url);
    console.log('   Load Time:', googleResponse.data.performance.loadTime + 'ms');
    console.log('   Word Count:', googleResponse.data.performance.wordCount);
    console.log('   SEO Score:', googleResponse.data.seo.score);
    console.log('   Technologies Detected:', googleResponse.data.techStack);
    console.log('');

    // Test error handling with invalid URL
    console.log('5. Testing Error Handling (Invalid URL):');
    try {
      await axios.post(`${BASE_URL}/analyze`, {
        url: 'invalid-url'
      });
    } catch (error) {
      console.log('✅ Error handled correctly:', error.response.data.error);
    }
    console.log('');

    // Test error handling with missing URL
    console.log('6. Testing Error Handling (Missing URL):');
    try {
      await axios.post(`${BASE_URL}/analyze`, {});
    } catch (error) {
      console.log('✅ Error handled correctly:', error.response.data.error);
    }
    console.log('');

    // Test 404 endpoint
    console.log('7. Testing 404 Endpoint:');
    try {
      await axios.get(`${BASE_URL}/nonexistent`);
    } catch (error) {
      console.log('✅ 404 handled correctly:', error.response.data.error);
    }

    console.log('\n🎉 All tests completed successfully!');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
    }
  }
}

testEndpoints();
