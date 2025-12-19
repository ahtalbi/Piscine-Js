import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

async function main() {
    try {
        const directory = process.argv[2];
        if (!directory) return;

        const files = await readdir(directory);
        let arr1 = [];

        for (const file of files) {
            if (!/\.json$/i.test(file)) continue;

            const filePath = path.join(directory, file);
            const contents = await readFile(filePath, 'utf8');
            const obj = JSON.parse(contents);

            if (String(obj.answer || "").toLowerCase() !== "yes") continue;

            const temp = file.split('.')[0];
            const temp1 = temp.split('_');
            const fullName = `${temp1[1]} ${temp1[0]}`;
            
            arr1.push(fullName);
        }

        arr1.sort((a, b) => a.localeCompare(b));

        let res = '';
        for (let i = 0; i < arr1.length; i++) {
            res += `${i + 1}. ${arr1[i]}`;
            if (i !== arr1.length - 1) res += '\n';
        }

        await writeFile('vip.txt', res);

    } catch (err) {
        console.log("Error: ", err.message);   
    }
}

main();