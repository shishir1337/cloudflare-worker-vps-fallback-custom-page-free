// Test script to verify maintenance page functionality
const https = require('https');

async function testMaintenancePage() {
    console.log('🔍 Testing Maintenance Page Functionality...\n');
    
    // Test 1: Direct Worker URL
    console.log('1️⃣ Testing Worker directly:');
    try {
        const response = await fetch('https://maintenance-worker.shishirdevilzz.workers.dev');
        console.log(`   Status: ${response.status}`);
        console.log(`   Maintenance Mode: ${response.headers.get('X-Maintenance-Mode')}`);
        console.log(`   ✅ Worker is working!\n`);
    } catch (error) {
        console.log(`   ❌ Worker error: ${error.message}\n`);
    }
    
    // Test 2: VPS Status
    console.log('2️⃣ Testing VPS status:');
    try {
        const response = await fetch('https://www.outnet.com.bd/', {
            signal: AbortSignal.timeout(5000)
        });
        console.log(`   Status: ${response.status}`);
        console.log(`   ✅ VPS is UP - maintenance page should NOT show\n`);
    } catch (error) {
        console.log(`   ❌ VPS is DOWN: ${error.message}`);
        console.log(`   ✅ Maintenance page should show automatically\n`);
    }
    
    // Test 3: Domain routing (if set up)
    console.log('3️⃣ Testing domain routing:');
    console.log('   Visit: https://outnet.com.bd/');
    console.log('   If you see "This site can\'t be reached", you need to:');
    console.log('   - Add domain to Cloudflare');
    console.log('   - Set up Worker route: outnet.com.bd/*');
    console.log('   - Enable Cloudflare proxy (orange cloud) on DNS A record\n');
    
    console.log('📋 Next Steps:');
    console.log('1. Go to Cloudflare Dashboard');
    console.log('2. Add outnet.com.bd domain (if not added)');
    console.log('3. Go to Workers & Pages → maintenance-worker');
    console.log('4. Click "Add route" → Enter: outnet.com.bd/*');
    console.log('5. Go to DNS → Enable proxy (orange cloud) on A record');
    console.log('6. Test: https://outnet.com.bd/');
}

testMaintenancePage();
