const test = require("node:test");
const assert = require("node:assert");
const { calculateFine } = require("../src/fine");

test("no fine when the book is returned on time", () => {
  assert.strictEqual(calculateFine(0), 0);
});

test("Rs 2 per day in the first week", () => {
  assert.strictEqual(calculateFine(5), 10);
  assert.strictEqual(calculateFine(7), 14);
});

test("Rs 5 per day after the first week", () => {
  assert.strictEqual(calculateFine(10), 29);
});

test("fine is capped at Rs 200", () => {
  assert.strictEqual(calculateFine(100), 200);
});

test("negative or decimal days are rejected", () => {
  assert.throws(() => calculateFine(-1));
  assert.throws(() => calculateFine(2.5));
});
