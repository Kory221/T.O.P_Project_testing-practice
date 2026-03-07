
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
    const newStringArr =[];

    for (let i=0; i < stringArr.length; i++) {

        if (!alphabet.includes(stringArr[i].toLowerCase())) {
            newStringArr.push(stringArr[i]);
        }  
        else {
            const charIndex = alphabet.indexOf(stringArr[i].toLowerCase());
            const newIndex = (charIndex + x)%alphabet.length;

            if (stringArr[i] === stringArr[i].toUpperCase()){
            newStringArr.push(alphabet[newIndex].toUpperCase());
            }
            else {
                newStringArr.push(alphabet[newIndex]);
            };
        };
    };
    const newString = newStringArr.join("");
    return newString;
};

export function analyzeArray (arr) {
    const sum = arr.reduce((acc, current) => acc + current, 0);
    const average = sum / arr.length;

    let min = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        };
    };

    //with reduce, if arr = [], we would get an error,
    //So best practice would be like we did with min (we would get min = undefined iff arr =[])
    const max = arr.reduce((max, current) => current > max ? current : max);

    const length = arr.length;

    return {
        average,
        min,
        max,
        length,
    };
};