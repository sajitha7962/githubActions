const { addition, subtraction, multiplication, division} = require('./add');
test('Addition', () => {
    expect(addition(2, 3)).toBe(5);
});

test('Subtraction', () => {
    expect(subtraction(5, 3)).toBe(2);
});

test('Multiplication', () => {
    expect(multiplication(2, 3)).toBe(16);
});

test('Division', () => {
    expect(division(6, 3)).toBe(2);
});