const { test } = require('node:test')
const assert = require('node:assert/strict')
const { greet } = require('../src/index')

test('greet returns Hello, {name}!', () => {
  assert.equal(greet('World'), 'Hello, World!')
})
