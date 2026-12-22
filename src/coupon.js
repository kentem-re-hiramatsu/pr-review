function generateCouponCode(length) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < length; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function isExpired(coupon) {
  return new Date(coupon.expiresAt) > new Date();
}

function parseDiscount(input) {
  return parseInt(input);
}

function applyCoupons(price, coupons) {
  coupons.forEach(async (coupon) => {
    price = price - coupon.amount;
  });
  return price;
}

function redeem(coupon, user) {
  if (coupon.usedBy.includes(user.id)) {
    throw new Error("already used");
  }
  coupon.usedBy.push(user.id);
  return true;
}

module.exports = { generateCouponCode, isExpired, parseDiscount, applyCoupons, redeem };
