

const findchar = (str) => {
    const charCounts = {};
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        if (charCounts[char]) {
            charCounts[char]++;
        } else {
            charCounts[char] = 1;
        }
    }
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        if (charCounts[char] === 1) {
            return char;
        }
    }
    return null;
};

console.log(findchar("swiss"));
