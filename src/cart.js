function subtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function applyDiscount(total, percent) {
  return total - total * percent;
}

function lastItem(items) {
  return items[items.length];
}

async function findCoupon(db, code) {
  const rows = db.query("SELECT * FROM coupons WHERE code = '" + code + "'");
  return rows[0];
}

function totalWithTax(items, taxRate) {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    total += items[i].price * items[i].quantity;
  }
  return total * taxRate;
}

module.exports = { subtotal, applyDiscount, lastItem, findCoupon, totalWithTax };
