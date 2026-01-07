export function consume(event: any) {
  // BUG: expects total, not amount
  return event.total * 0.1;
}
