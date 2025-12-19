import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const serv = http.createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json');

    const name = req.url.slice(1);

    try {
        const fpath = path.join(process.cwd(), `${name}.json`);
        const body = await readFile(fpath, 'utf8');
        
        res.statusCode = 200;
        res.end(body);
    } catch (err) {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: 'guest not found' }));
    }
});

serv.listen(5000, () => {
    console.log('Server is listening on port 5000');
});