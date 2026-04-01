/**
 * FireAPI - API Testing Toolkit
 */

const https = require('https');
const http = require('http');

class FireAPI {
  constructor(config = {}) {
    this.baseUrl = config.baseUrl || '';
    this.headers = config.headers || {};
    this.timeout = config.timeout || 30000;
  }

  async request(method, path, options = {}) {
    const url = new URL(path, this.baseUrl);
    const headers = { ...this.headers, ...options.headers };
    
    return new Promise((resolve, reject) => {
      const req = (url.protocol === 'https:' ? https : http).request({
        hostname: url.hostname,
        port: url.port,
        path: url.pathname + url.search,
        method: method,
        headers: headers,
        timeout: this.timeout
      }, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: data
          });
        });
      });
      
      req.on('error', reject);
      req.on('timeout', () => reject(new Error('Request timeout')));
      
      if (options.body) {
        req.write(typeof options.body === 'string' ? options.body : JSON.stringify(options.body));
      }
      
      req.end();
    });
  }

  get(path, options) { return this.request('GET', path, options); }
  post(path, options) { return this.request('POST', path, options); }
  put(path, options) { return this.request('PUT', path, options); }
  delete(path, options) { return this.request('DELETE', path, options); }
  patch(path, options) { return this.request('PATCH', path, options); }
}

module.exports = { FireAPI };
