import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

async function main() {
    try {
        let files = await readdir(process.argv[2]);
        let res = [];

        for (const file of files) {
            if (!file.endsWith('.json')) continue;
            const content = await readFile(path.join(process.argv[2], file), 'utf8');
            const data = JSON.parse(content);
            if (data.answer && data.answer.toUpperCase() === 'YES') {
                res.push({ first: data.first, last: data.last });
            }
        }

        res.sort((a, b) => a.last.localeCompare(b.last));

        res.forEach((person, i) => {
            console.log(`${i + 1}. ${person.last} ${person.first}`);
        });
    } catch (err) {
        console.error("Error:", err.message);
    }
}

main();
