import { refund } from "../services/refund-service/refund";
 
test("refund returns input", () => {
  expect(refund(100)).toBe(100);
});
