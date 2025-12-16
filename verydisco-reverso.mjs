import { readFile } from 'node:fs/promises';

let fileName = process.argv[2];

let data = await readFile(fileName, {encoding:"utf-8"});

let res = data
    .split(' ')
    .map(word => {
        let mid = Math.floor(word.length / 2);
        return word.slice(mid) + word.slice(0, mid);
    })
    .join(' ');


console.log(res);
