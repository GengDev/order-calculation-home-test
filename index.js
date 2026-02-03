const calculatePrice = require('./src/calculator');

// ตัวอย่างการใช้งาน
const order = {
  RED: 1,
  GREEN: 1,
  ORANGE: 2
};

const total = calculatePrice(order, true);
console.log('Total price:', total);
