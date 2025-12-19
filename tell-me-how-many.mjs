import { readdir } from 'node:fs/promises';

async function main() {
    try {
        const res = await readdir(process.argv[2]);
        console.log(res.length);
    } catch (err) {
        console.error("Error:", err.message);
    }
}

main();