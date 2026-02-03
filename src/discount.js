// อัตราส่วนลดต่าง ๆ
const MEMBER_DISCOUNT_RATE = 0.10;
const DOUBLE_SET_DISCOUNT_RATE = 0.05;

// เฉพาะสินค้ากลุ่มนี้เท่านั้นที่เข้าร่วมโปรซื้อเป็นคู่
const DOUBLE_SET_ITEMS = ['ORANGE', 'PINK', 'GREEN'];

function getMemberDiscount(total, isMember) {
  // ถ้าไม่ใช่สมาชิก ไม่ต้องคิดอะไรเพิ่ม
  if (!isMember) return 0;

  return total * MEMBER_DISCOUNT_RATE;
}

function getDoubleSetDiscount(orderItems, total) {
  // เช็คว่าในบิลนี้
  // มีสินค้าอย่างน้อย 1 ตัวที่อยู่ในโปร และซื้อ >= 2 ชุดหรือไม่
  const isEligible = DOUBLE_SET_ITEMS.some(
    item => orderItems[item] >= 2
  );

  return isEligible ? total * DOUBLE_SET_DISCOUNT_RATE : 0;
}

module.exports = {
  getMemberDiscount,
  getDoubleSetDiscount
};
