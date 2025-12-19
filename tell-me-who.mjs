import { readdir } from 'node:fs/promises';

async function main() {
    try {
        let res = await readdir(process.argv[2]);
        res.sort((a, b) => a.localeCompare(b))
            .map((e, i) => {
               const name = e.replace(/\.json$/, "");
                const [first, last] = name.split('_');
                console.log(`${i + 1}. ${last} ${first}`);
            });
    } catch (err) {
        console.error("Error:", err.message);
    }
}

main();