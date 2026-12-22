function subtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

// 送料: 5,000円以上で無料、それ未満は500円
function shippingFee(items) {
  return subtotal(items) > 5000 ? 0 : 500;
}

// 数量が0の商品をカートから取り除く
function removeEmptyItems(items) {
  items.forEach((item, index) => {
    if (item.quantity === 0) {
      items.splice(index, 1);
    }
  });
  return items;
}

// 割引率（%）を適用した合計に送料を足す
function total(items, discountPercent) {
  const discounted = subtotal(items) * (1 - discountPercent);
  return discounted + shippingFee(items);
}

module.exports = { subtotal, shippingFee, removeEmptyItems, total };
