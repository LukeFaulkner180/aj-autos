const assert = require('node:assert/strict');
const { prefetchTarget } = require('./navigation.js');
const current = 'https://lukefaulkner180.github.io/aj-autos/services.html';
assert.equal(prefetchTarget('contact.html', current), 'https://lukefaulkner180.github.io/aj-autos/contact.html');
assert.equal(prefetchTarget('vehicle.html?id=ford-fiesta', current), 'https://lukefaulkner180.github.io/aj-autos/vehicle.html?id=ford-fiesta');
assert.equal(prefetchTarget('used-cars.html?budget=8000#stock', current), 'https://lukefaulkner180.github.io/aj-autos/used-cars.html?budget=8000');
for (const target of ['#main', 'services.html', 'reviews.html', 'admin.html', '../private.html', 'https://facebook.com/', 'mailto:hello@example.com', 'javascript:alert(1)']) assert.equal(prefetchTarget(target, current), null);
assert.equal(prefetchTarget('contact.html', 'file:///C:/demo/index.html'), null);
console.log('PASS: navigation hints stay within public pages, preserve stock queries and exclude self, external, admin and local-file links.');
