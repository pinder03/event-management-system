// Test script to check if events table exists and query works
const pool = require('./config/database');
require('dotenv').config();

async function testEvents() {
    try {
        console.log('Testing database connection...');
        
        // Check if events table exists
        const [tables] = await pool.execute(
            `SELECT TABLE_NAME 
             FROM information_schema.TABLES 
             WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'events'`,
            [process.env.DB_NAME || 'simplify_event_db']
        );
        
        if (tables.length === 0) {
            console.error('❌ Events table does not exist!');
            process.exit(1);
        }
        
        console.log('✅ Events table exists');
        
        // Count events
        const [count] = await pool.execute('SELECT COUNT(*) as total FROM events');
        console.log(`📊 Total events: ${count[0].total}`);
        
        // Try to get events
        const [events] = await pool.execute(
            `SELECT e.*,
                    (SELECT COUNT(*) FROM event_likes WHERE event_id = e.event_id) as like_count,
                    (SELECT COUNT(*) FROM participants WHERE event_id = e.event_id) as participant_count
             FROM events e
             ORDER BY e.created_at DESC
             LIMIT 5`
        );
        
        console.log(`✅ Query successful! Found ${events.length} events`);
        
        if (events.length > 0) {
            console.log('Sample event:', JSON.stringify(events[0], null, 2));
        }
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        console.error('Error code:', error.code);
        console.error('SQL State:', error.sqlState);
        console.error('SQL Message:', error.sqlMessage);
        console.error('Stack:', error.stack);
        process.exit(1);
    }
}

testEvents();

