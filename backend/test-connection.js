// Test database connection from Node.js
const mysql = require('mysql2/promise');
require('dotenv').config();

async function testConnection() {
    let connection;
    try {
        console.log('Testing database connection...');
        console.log('Config:', {
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD ? '***' : '(empty)',
            database: process.env.DB_NAME || 'simplify_event_db',
            port: process.env.DB_PORT || 3306
        });
        
        connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'simplify_event_db',
            port: process.env.DB_PORT || 3306
        });
        
        console.log('✅ Connected to MySQL successfully!');
        
        // Test query
        const [rows] = await connection.execute('SELECT COUNT(*) as total FROM events');
        console.log(`✅ Query successful! Events table has ${rows[0].total} events`);
        
        // Test the actual events query
        const [events] = await connection.execute(
            `SELECT e.*,
                    COALESCE((SELECT COUNT(*) FROM event_likes WHERE event_id = e.event_id), 0) as like_count,
                    COALESCE((SELECT COUNT(*) FROM participants WHERE event_id = e.event_id), 0) as participant_count
             FROM events e
             ORDER BY e.created_at DESC
             LIMIT 5`
        );
        
        console.log(`✅ Events query successful! Found ${events.length} events`);
        if (events.length > 0) {
            console.log('First event:', events[0].event_name);
        }
        
        await connection.end();
        console.log('✅ Connection closed successfully');
        process.exit(0);
        
    } catch (error) {
        console.error('❌ Connection failed!');
        console.error('Error message:', error.message);
        console.error('Error code:', error.code);
        console.error('Error SQL State:', error.sqlState);
        console.error('Full error:', error);
        
        if (connection) {
            await connection.end();
        }
        process.exit(1);
    }
}

testConnection();

