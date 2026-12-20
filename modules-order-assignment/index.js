import { calculateOrderTotal } from "./utils.js";
import order from "./data.js";
import dayjs from "dayjs";

const today = dayjs();

console.log(`Order ${order.id}`);
console.log(`Created: ${order.createdAt}`);
console.log(`Total: $${calculateOrderTotal(order.items)}`);
console.log(today.format("DD/MM/YYYY"));
