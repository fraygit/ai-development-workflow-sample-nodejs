const { test } = require('node:test')
const assert = require('node:assert/strict')
const { greet } = require('../src/index')

test('greet returns Hello World', () => {
  assert.equal(greet(), 'Hello World')
})
