#!/usr/bin/env node
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, '..', 'dist');
const landing = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(dist, 'be33ypr0m1x', 'index.html'), 'utf8');

assert.match(landing, /href="\.\/be33ypr0m1x\/"/);
assert.match(landing, /Fr35aa/);
assert.match(app, /id="transform-input"/);
assert.match(app, /src="\.\.\/js\/app\.js"/);
assert.match(app, /href="\.\.\/css\/be33ypr0m1x\.css/);
for (const asset of ['css/landing.css', 'js/app.js', 'js/bundles/transforms-bundle.js', 'js/data/emojiData.js']) {
    assert.ok(fs.existsSync(path.join(dist, asset)), `Missing built asset: ${asset}`);
}
for (const root of ['http://localhost:8080/', 'https://example.github.io/be33ypr0m1x/']) {
    const appUrl = new URL('./be33ypr0m1x/', root);
    assert.strictEqual(new URL('../js/app.js', appUrl).href, new URL('js/app.js', root).href);
}
console.log('Landing and application build output tests passed');