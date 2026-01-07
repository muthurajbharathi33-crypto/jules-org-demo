const refund = require("../services/refund-service");

test("refund returns original amount", () => {
  expect(refund(100)).toBe(100);
});
