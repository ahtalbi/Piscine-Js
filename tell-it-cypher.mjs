import { readFile, writeFile } from 'node:fs/promises';
import { Buffer } from 'node:buffer';

let file = process.argv[2];
let mode = process.argv[3];
let newName = process.argv[4];

if (file && mode) {
    let data = await readFile(file);

    if (mode === 'encode') {
        let res = data.toString('base64');
        let out = 'cypher.txt';
        if (newName) {
            out = newName;
        }
        await writeFile(out, res);
    }

    if (mode === 'decode') {
        let res = Buffer.from(data.toString(), 'base64');
        let out = 'clear.txt';
        if (newName) {
            out = newName;
        }
        await writeFile(out, res);
    }
}