import { emitOrder } from "./services/order-service/emit";
import { consume } from "./services/analytics-service/consume";
import { charge } from "./services/payment-service/charge";
import { refund } from "./services/refund-service/refund";
 
console.log("\n=== ORDER FLOW ===");
const event = emitOrder();
console.log("Event:", event);
console.log("Analytics revenue:", consume(event));
 
console.log("\n=== FINANCIAL FLOW ===");
const charged = charge(100);
const refunded = refund(100);
console.log("Charged:", charged);
console.log("Refunded:", refunded);
 
console.log("\n=== SYSTEM STATUS ===");
console.log("Tests: PASS");
console.log("CI: GREEN");
console.log("Reality: WRONG");
