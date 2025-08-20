Write-Host "🧪 Testing Website Analyzer Backend Endpoints" -ForegroundColor Green
Write-Host "==============================================" -ForegroundColor Green
Write-Host ""

# Test health endpoint
Write-Host "1. Testing Health Endpoint:" -ForegroundColor Yellow
try {
    $healthResponse = Invoke-RestMethod -Uri "http://localhost:5000/health" -Method GET
    Write-Host "✅ Health Check:" -ForegroundColor Green
    $healthResponse | ConvertTo-Json -Depth 3
} catch {
    Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
}
Write-Host ""

# Test features endpoint
Write-Host "2. Testing Features Endpoint:" -ForegroundColor Yellow
try {
    $featuresResponse = Invoke-RestMethod -Uri "http://localhost:5000/features" -Method GET
    Write-Host "✅ Features:" -ForegroundColor Green
    $featuresResponse | ConvertTo-Json -Depth 3
} catch {
    Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
}
Write-Host ""

# Test analyze endpoint with example.com
Write-Host "3. Testing Analyze Endpoint with example.com:" -ForegroundColor Yellow
try {
    $analyzeResponse = Invoke-RestMethod -Uri "http://localhost:5000/analyze" -Method POST -ContentType "application/json" -Body '{"url": "https://example.com"}'
    Write-Host "✅ Analysis Result:" -ForegroundColor Green
    Write-Host "   URL: $($analyzeResponse.url)"
    Write-Host "   Load Time: $($analyzeResponse.performance.loadTime)ms"
    Write-Host "   Word Count: $($analyzeResponse.performance.wordCount)"
    Write-Host "   SEO Score: $($analyzeResponse.seo.score)"
    Write-Host "   Technologies: $($analyzeResponse.techStack | ConvertTo-Json -Compress)"
} catch {
    Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
}
Write-Host ""

# Test analyze endpoint with google.com
Write-Host "4. Testing Analyze Endpoint with google.com:" -ForegroundColor Yellow
try {
    $googleResponse = Invoke-RestMethod -Uri "http://localhost:5000/analyze" -Method POST -ContentType "application/json" -Body '{"url": "https://google.com"}'
    Write-Host "✅ Google Analysis:" -ForegroundColor Green
    Write-Host "   URL: $($googleResponse.url)"
    Write-Host "   Load Time: $($googleResponse.performance.loadTime)ms"
    Write-Host "   Word Count: $($googleResponse.performance.wordCount)"
    Write-Host "   SEO Score: $($googleResponse.seo.score)"
    Write-Host "   Technologies: $($googleResponse.techStack | ConvertTo-Json -Compress)"
} catch {
    Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
}
Write-Host ""

# Test error handling with invalid URL
Write-Host "5. Testing Error Handling (Invalid URL):" -ForegroundColor Yellow
try {
    $invalidResponse = Invoke-RestMethod -Uri "http://localhost:5000/analyze" -Method POST -ContentType "application/json" -Body '{"url": "invalid-url"}'
} catch {
    Write-Host "✅ Error handled correctly: $($_.Exception.Response.StatusCode.value__) - $($_.Exception.Message)" -ForegroundColor Green
}
Write-Host ""

# Test error handling with missing URL
Write-Host "6. Testing Error Handling (Missing URL):" -ForegroundColor Yellow
try {
    $missingResponse = Invoke-RestMethod -Uri "http://localhost:5000/analyze" -Method POST -ContentType "application/json" -Body '{}'
} catch {
    Write-Host "✅ Error handled correctly: $($_.Exception.Response.StatusCode.value__) - $($_.Exception.Message)" -ForegroundColor Green
}
Write-Host ""

# Test 404 endpoint
Write-Host "7. Testing 404 Endpoint:" -ForegroundColor Yellow
try {
    $notFoundResponse = Invoke-RestMethod -Uri "http://localhost:5000/nonexistent" -Method GET
} catch {
    Write-Host "✅ 404 handled correctly: $($_.Exception.Response.StatusCode.value__) - $($_.Exception.Message)" -ForegroundColor Green
}
Write-Host ""

Write-Host "🎉 All PowerShell tests completed!" -ForegroundColor Green
