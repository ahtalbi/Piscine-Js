import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

async function main() {
    try {
        const dir = process.argv[2];
        const files = await readdir(dir);
        let res = [];

        for (const fileName of files) {
            const filePath = path.join(dir, fileName);
            const content = await readFile(filePath, 'utf8');
            const data = JSON.parse(content);
            if (data.answer === 'YES') {
                res.push(`${data.lastname} ${data.firstname}`);
            }
        }

        res = res.map((name, index) => `${index + 1}. ${name}`).join("\n");
        await writeFile('vip.txt', res, 'utf8');
    } catch (err) {
        console.error("Error:", err.message);
    }
}

main();
