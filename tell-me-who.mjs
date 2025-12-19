import { readdir } from 'node:fs/promises';

async function main() {
    try {
        let res = await readdir(process.argv[2]);
        res = res.map(e => {
            const name = e.replace(/\.json$/, "");
            const [first, last] = name.split('_');
            return { first, last };
        });

        res.sort((a, b) => a.last.localeCompare(b.last));

        res.forEach((person, i) => {
            console.log(`${i + 1}. ${person.last} ${person.first}`);
        });
    } catch (err) {
        console.error("Error:", err.message);
    }
}

main();