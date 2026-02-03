const MENU = require('./menu');
const { getMemberDiscount, getDoubleSetDiscount} = require('./discount');

function calculatePrice(orderItems, isMember = false) {
  let total = 0;

  // คำนวณราคารวมพื้นฐานจากรายการที่สั่ง
  for (const item in orderItems) {
    const price = MENU[item];

    // กันกรณีส่งชื่อสินค้าที่ไม่มีในระบบ
    if (!price) {
      throw new Error(`Invalid menu item: ${item}`);
    }

    total += price * orderItems[item];
  }

  // ส่วนลดโปรซื้อเป็นคู่ ต้องคิดก่อน
  const doubleSetDiscount = getDoubleSetDiscount(orderItems, total);

  // ส่วนลดสมาชิก คิดจากยอดที่หักโปรอื่นแล้ว
  const memberDiscount = getMemberDiscount(total - doubleSetDiscount,isMember);

  return total - doubleSetDiscount - memberDiscount;
}

module.exports = calculatePrice;
