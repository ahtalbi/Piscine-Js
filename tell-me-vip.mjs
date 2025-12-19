import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

async function main() {
    try {
        const dir = process.argv[2];
        if (!dir) return;

        const files = await readdir(dir);
        let res = [];

        for (const fileName of files) {
            if (path.extname(fileName) !== '.json') {
                continue;
            }
            const filePath = path.join(dir, fileName);
            const content = await readFile(filePath, 'utf8');
            const data = JSON.parse(content);
            
            if (data.answer === 'YES') {
                res.push(`${data.lastname} ${data.firstname}`);
            }
        }

        res.sort();

        const output = res.length > 0 
            ? res.map((name, index) => `${index + 1}. ${name}`).join('\n') + '\n' 
            : '';

        await writeFile('vip.txt', output, 'utf8');
    } catch (err) {
        console.error("Error:", err.message);
    }
}

main();