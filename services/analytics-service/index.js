function consumeOrder(event) {
  // expects "total" but receives "amount"
  return event.total * 0.1;
}

module.exports = consumeOrder;
