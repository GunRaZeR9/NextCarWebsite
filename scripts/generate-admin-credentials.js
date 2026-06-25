#!/usr/bin/env node

const bcrypt = require('bcrypt');
const crypto = require('crypto');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Enter admin password: ', async (password) => {
  if (!password || password.length < 8) {
    console.error('❌ Password must be at least 8 characters');
    rl.close();
    process.exit(1);
  }

  try {
    const hash = await bcrypt.hash(password, 12);
    const jwtSecret = crypto.randomBytes(32).toString('hex');
    const urlSlug = crypto.randomBytes(8).toString('hex');

    console.log('\n✅ Admin Credentials Generated\n');
    console.log('Add these to your .env file:\n');
    console.log(`ADMIN_PASSWORD_HASH=${hash}`);
    console.log(`ADMIN_JWT_SECRET=${jwtSecret}`);
    console.log(`ADMIN_URL_SLUG=${urlSlug}`);
    console.log('\n📋 Store this password safely — you cannot recover it!\n');
  } catch (err) {
    console.error('❌ Error generating credentials:', err.message);
    process.exit(1);
  }

  rl.close();
});
