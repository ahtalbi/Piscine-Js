const getURL = (str) => str.match(/https?:\/\/\S+/g);
const greedyQuery = (str) => str.match(/https?:\/\/\S+\?(\S+\=){3,}\S+/g);
const notSoGreedy = (str) => str.match(/https?:\/\/\S+\?(?:[^\s?=]+\=[^\s?=]+)(?:[^\s?=]+\=[^\s?=]+)(?:[^\s?=]+\=[^\s?=]+)?(?=\s)/g);
