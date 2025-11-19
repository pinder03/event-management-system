// Test the events API endpoint
const axios = require('axios');

async function testAPI() {
    try {
        console.log('🧪 Testing events API endpoint...');
        
        const response = await axios.get('http://localhost:5000/api/events?limit=6');
        
        console.log('✅ API Response:', response.status);
        console.log('📊 Response data:', JSON.stringify(response.data, null, 2));
        
        if (response.data.success) {
            console.log(`✅ Success! Found ${response.data.events.length} events`);
            console.log(`📄 Events:`);
            response.data.events.forEach((event, index) => {
                console.log(`${index + 1}. ${event.event_name} - ${event.organizer}`);
            });
        }
        
        process.exit(0);
    } catch (error) {
        console.error('❌ API Error:', error.message);
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        }
        process.exit(1);
    }
}

testAPI();

