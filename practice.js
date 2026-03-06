
export function capitalize(string) {
    return string[0].toUpperCase() + string.slice(1);
};

export function reverseString(string) {
    return string.split("").reverse().join("");
};

export const calculator = {
    add : (a,b) => a + b,
    subtract : (a,b) => a - b,
    divide : (a,b) => a / b,
    multiply : (a,b) => a * b,
};

export function caesarCipher (string, x) {
    const alphabet = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
    const stringArr = string.split("");
    const alphabetMaxIndex = alphabet.length - 1;
    const newStringArr =[];

    for (let i=0; i < stringArr.length; i++) {
        const charIndex = alphabet.indexOf(stringArr[i]);
        let newIndex = charIndex + x;
        
        if (newIndex > alphabetMaxIndex) {
            newStringArr.push(alphabet[newIndex - (alphabetMaxIndex + 1)]);
        }
        else {
            newStringArr.push(alphabet[newIndex]);
        };
    };
    const newString = newStringArr.join("");
    return newString;
};