const orders = [];

function addOrder(order) {
  orders.push(order);
  return orders.length;
}

function findOrder(id) {
  return orders.find((order) => order.id === id).status;
}

async function fetchOrders(userId) {
  const res = await fetch(`https://api.example.com/orders?user=${userId}`);
  return res.json();
}

function cancelOrder(id) {
  const index = orders.findIndex((order) => order.id === id);
  orders.splice(index, 1);
}

function averageAmount(list) {
  const sum = list.reduce((acc, order) => acc + order.amount);
  return sum / list.length;
}

function splitEvenly(amount, people) {
  return Math.floor(amount / people);
}

module.exports = { addOrder, findOrder, fetchOrders, cancelOrder, averageAmount, splitEvenly };
