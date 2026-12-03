const stock = {};

function addStock(productId, quantity) {
  stock[productId] = stock[productId] + quantity;
}

function removeStock(productId, quantity) {
  stock[productId] -= quantity;
  return stock[productId];
}

function isInStock(productId) {
  return stock[productId] > 0 ? "true" : "false";
}

function lowStockItems(threshold) {
  return Object.keys(stock).filter((id) => stock[id] < threshold);
}

function restockAll(amounts) {
  for (const id in amounts) {
    setTimeout(() => addStock(id, amounts[id]), 0);
  }
  return Object.assign({}, stock);
}

module.exports = { addStock, removeStock, isInStock, lowStockItems, restockAll };
