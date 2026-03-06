import {capitalize, reverseString} from "./practice.js";

test('capitalize "hello"', () => {
    expect(capitalize("hello")).toBe("Hello");
});

test('reverse "hello"', ()=> {
    expect(reverseString("hello")).toBe("olleh");
});