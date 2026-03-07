import {capitalize, reverseString, calculator, caesarCipher, analyzeArray} from "./practice.js";

test('capitalize "hello"', () => {
    expect(capitalize("hello")).toBe("Hello");
});

test('reverse "hello"', ()=> {
    expect(reverseString("hello")).toBe("olleh");
});

test ('calculator basic', ()=> {
    expect (calculator.add(3,2)).toBe(5);
    expect (calculator.subtract(3,2)).toBe(1);
    expect (calculator.divide(3,2)).toBe(1.5);
    expect (calculator.multiply(3,2)).toBe(6);
});

test ('caesarCipher 1', ()=> {
    expect (caesarCipher("hello", 2)).toBe("jgnnq");
});

test ('caesarCipher 2', ()=> {
    expect (caesarCipher("xyz", 3)).toBe("abc");
});

test ('caesarCipher 3', ()=> {
    expect (caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

test ('caesarCipher 4', ()=> {
    expect (caesarCipher ("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test ('analyzeArray average', ()=> {
    expect (analyzeArray([1,8,3,4,2,6]).average).toBe(4);
});

test ('analyzeArray min', ()=> {
    expect (analyzeArray([1,8,3,4,2,6]).min).toBe(1);
});

test ('analyzeArray max', ()=> {
    expect (analyzeArray([1,8,3,4,2,6]).max).toBe(8);
});

test ('analyzeArray length', ()=> {
    expect (analyzeArray([1,8,3,4,2,6]).length).toBe(6);
});