import { readFile, writeFile } from 'node:fs/promises';
import { Buffer } from 'node:buffer';

const file = process.argv[2];
const mode = process.argv[3];
const newName = process.argv[4];

if (file && mode) {
    const data = await readFile(file);

    if (mode === 'encode') {
        const result = data.toString('base64');
        let outputName = 'cypher.txt';
        if (newName) {
            outputName = newName;
        }
        await writeFile(outputName, result);
    }

    if (mode === 'decode') {
        const result = Buffer.from(data.toString(), 'base64');
        let outputName = 'clear.txt';
        if (newName) {
            outputName = newName;
        }
        await writeFile(outputName, result);
    }
}