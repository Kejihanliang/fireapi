#!/usr/bin/env node

const { FireAPI } = require('../src/index.js');

const args = process.argv.slice(2);
const method = args[0] || 'GET';
const url = args[1] || 'https://httpbin.org/get';

const api = new FireAPI();

console.log(`\n🔥 FireAPI - ${method} ${url}\n`);

api.request(method, url)
  .then(res => {
    console.log(`Status: ${res.status}`);
    console.log('Response:', res.body.substring(0, 500));
  })
  .catch(err => console.error('Error:', err.message));
