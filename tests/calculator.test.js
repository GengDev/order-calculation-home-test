const calculatePrice = require('../src/calculator');

describe('Food store calculator', () => {
  test('สั่ง Red + Green ไม่มีส่วนลด', () => {
    const order = { RED: 1, GREEN: 1 };
    expect(calculatePrice(order)).toBe(90);
  });

  test('ใช้บัตรสมาชิก ลด 10%', () => {
    const order = { RED: 1, GREEN: 1 };
    expect(calculatePrice(order, true)).toBe(81);
  });

  test('สั่ง Orange 2 ชุด ได้ส่วนลดโปรซื้อเป็นคู่', () => {
    const order = { ORANGE: 2 };
    expect(calculatePrice(order)).toBe(228);
  });
});
