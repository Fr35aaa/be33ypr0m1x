#!/usr/bin/env node
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, '..', 'dist');
const app = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

assert.match(app, /id="transform-input"/);
assert.match(app, /src="js\/app\.js"/);
assert.match(app, /href="css\/be33ypr0m1x\.css/);
for (const asset of ['js/app.js', 'js/bundles/transforms-bundle.js', 'js/data/emojiData.js']) {
    assert.ok(fs.existsSync(path.join(dist, asset)), `Missing built asset: ${asset}`);
}
assert.ok(fs.existsSync(path.join(__dirname, '..', 'landing.html')));
assert.ok(fs.existsSync(path.join(__dirname, '..', 'css', 'landing.css')));
console.log('Standalone application build output tests passed');