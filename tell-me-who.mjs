import { readdir } from 'node:fs/promises';

async function main() {
    try {
        let res = await readdir(process.argv[2]);
        res.sort().forEach((e, i) => {
            console.log(`${i + 1}. ${e}`)
        })
    } catch (err) {
        console.error("Error:", err.message);
    }
}

main();