const { URL } = require('url');  // Use require instead of ES6 import
const a = new URL('https://example.com:8080');
console.log(a);
console.log(a.href);
