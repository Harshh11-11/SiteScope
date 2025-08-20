const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting SiteScope Development Environment...\n');

// Start backend server
console.log('📡 Starting Express.js Backend...');
const backend = spawn('node', ['server.js'], {
    stdio: 'inherit',
    shell: true
});

// Wait a moment for backend to start
setTimeout(() => {
    console.log('\n🌐 Starting React Frontend...');
    const frontend = spawn('npm', ['run', 'dev:frontend'], {
        stdio: 'inherit',
        shell: true
    });

    frontend.on('error', (error) => {
        console.error('❌ Frontend error:', error);
    });
}, 2000);

backend.on('error', (error) => {
    console.error('❌ Backend error:', error);
});

// Handle process termination
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down servers...');
    backend.kill();
    process.exit(0);
});

console.log('\n✅ Development servers starting...');
console.log('📱 Frontend will be available at: http://localhost:3000');
console.log('🔧 Backend API will be available at: http://localhost:5000');
console.log('\nPress Ctrl+C to stop all servers');
