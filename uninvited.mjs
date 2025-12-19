import http from 'node:http';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';

const serv = http.createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json');

    if (req.method === 'POST') {
        let body = '';

        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        req.on('end', async () => {
            try {
                const name = req.url.slice(1);
                const fpath = path.join(process.cwd(), 'guests', `${name}.json`);

                await writeFile(fpath, body);

                res.statusCode = 201;
                res.end(body);
            } catch (err) {
                res.statusCode = 500;
                res.end(JSON.stringify({ error: 'server failed' }));
            }
        });
    }
});

serv.listen(5000, () => {
    console.log('Server is listening on port 5000');
});