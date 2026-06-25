const { Client } = require('pg');
require('dotenv').config({ path: '../.env' });

const client = new Client({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
});

console.log('Testing connection with:');
console.log('  host:', process.env.DB_HOST);
console.log('  port:', process.env.DB_PORT);
console.log('  database:', process.env.DB_NAME);
console.log('  user:', process.env.DB_USER);
console.log('  password type:', typeof process.env.DB_PASS);
console.log('  password length:', process.env.DB_PASS?.length);

client.connect((err) => {
  if (err) {
    console.error('❌ Connection failed:', err.message);
    process.exit(1);
  }
  console.log('✅ Connected successfully!');
  client.end();
});
