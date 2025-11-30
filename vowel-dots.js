const vowels = /[aeiou]/gi;
const vowelDots = (str) => str.replaceAll(vowels, char => char+".");