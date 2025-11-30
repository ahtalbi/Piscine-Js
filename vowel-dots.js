const vowels = /[aeiuo]/g;
const vowelDots = (str) => str.replaceAll(vowels, char => char+".");