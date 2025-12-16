import { writeFile } from 'node:fs/promises';

let arg = process.argv[2];

let res = arg
    .split(' ')
    .map(word => {
        let mid = Math.ceil(word.length / 2);
        return word.slice(mid) + word.slice(0, mid);
    })
    .join(' ');

const p = writeFile('verydisco-forever.txt', res);
await p;