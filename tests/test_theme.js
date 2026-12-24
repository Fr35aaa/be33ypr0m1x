#!/usr/bin/env node

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const classes = new Set(['theme-cyberpunk', 'dark-theme']);
const storage = new Map([['theme', 'cyberpunk']]);
const context = {
    window: {},
    document: { body: { classList: {
        add: (...names) => names.forEach(name => classes.add(name)),
        remove: (...names) => names.forEach(name => classes.delete(name))
    } } },
    localStorage: {
        getItem: key => storage.get(key) || null,
        setItem: (key, value) => storage.set(key, value)
    },
    console
};
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/utils/theme.js'), 'utf8'), context);
const theme = context.window.ThemeUtils;

assert.deepStrictEqual(Array.from(theme.getThemes(), item => item.id), ['dark', 'light']);
assert.strictEqual(theme.initializeTheme(), 'dark', 'Removed saved themes should fall back to dark');
assert.strictEqual(theme.applyInitialTheme(), 'dark');
assert.ok(!classes.has('theme-cyberpunk'), 'Old theme classes should be removed');
assert.ok(classes.has('theme-dark') && classes.has('dark-theme'));
assert.strictEqual(theme.cycleTheme('dark'), 'light');
assert.ok(classes.has('theme-light') && classes.has('light-theme'));
assert.ok(!classes.has('theme-dark') && !classes.has('dark-theme'));
assert.strictEqual(storage.get('theme'), 'light');
assert.strictEqual(theme.initializeTheme(), 'light', 'Light mode should survive reload');
assert.strictEqual(theme.cycleTheme('light'), 'dark');
assert.strictEqual(storage.get('theme'), 'dark');

const html = fs.readFileSync(path.join(root, 'index.template.html'), 'utf8');
assert.match(html, /class="theme-toggle"[\s\S]*?@click="cycleTheme"/);
assert.match(html, /:aria-pressed="activeTheme === 'light'"/);
assert.ok(!html.includes('settings-theme-select'), 'Theme selection should not appear in settings');
console.log('Theme toggle tests passed');